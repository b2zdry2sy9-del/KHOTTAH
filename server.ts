import 'dotenv/config';
import express from 'express';
import type { NextFunction, Request, Response } from 'express';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';
import { registerMcpRoutes } from './server/mcp.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const GEMINI_MODEL = 'gemini-4-hydrogen';
const SESSION_TTL_MS = 12 * 60 * 60 * 1000; // 12 hours
const SESSION_SIGNING_SECRET =
  process.env.OWNER_SESSION_SECRET?.trim() || crypto.randomBytes(32).toString('hex');

// Fallback in-memory credential hash used ONLY when OWNER_ACCESS_CODE env var is unset
let claimedPasscodeHash: string | null = null;

// Simple per-IP failed-attempt rate limiter for unlock requests
const failedAttemptsByIp = new Map<string, { count: number; resetAt: number }>();
const MAX_FAILED_ATTEMPTS = 10;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;

function getClientIp(req: Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim()) {
    return forwarded.split(',')[0].trim();
  }
  return req.ip || 'unknown';
}

function isRateLimited(ip: string): boolean {
  const entry = failedAttemptsByIp.get(ip);
  if (!entry) return false;
  if (Date.now() > entry.resetAt) {
    failedAttemptsByIp.delete(ip);
    return false;
  }
  return entry.count >= MAX_FAILED_ATTEMPTS;
}

function recordFailedAttempt(ip: string): void {
  const now = Date.now();
  const entry = failedAttemptsByIp.get(ip);
  if (!entry || now > entry.resetAt) {
    failedAttemptsByIp.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
  } else {
    entry.count += 1;
  }
}

function clearFailedAttempts(ip: string): void {
  failedAttemptsByIp.delete(ip);
}

function hashPasscodeScrypt(passcode: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const salt = crypto.randomBytes(16).toString('hex');
    crypto.scrypt(passcode, salt, 64, (err, derivedKey) => {
      if (err) return reject(err);
      resolve(`${salt}:${derivedKey.toString('hex')}`);
    });
  });
}

function verifyPasscodeScrypt(passcode: string, stored: string): Promise<boolean> {
  return new Promise((resolve) => {
    const [salt, hexHash] = stored.split(':');
    if (!salt || !hexHash) return resolve(false);
    crypto.scrypt(passcode, salt, 64, (err, derivedKey) => {
      if (err) return resolve(false);
      const expected = Buffer.from(hexHash, 'hex');
      if (expected.length !== derivedKey.length) return resolve(false);
      resolve(crypto.timingSafeEqual(expected, derivedKey));
    });
  });
}

function verifyConstantTimeString(input: string, expected: string): boolean {
  const a = crypto.createHash('sha256').update(input, 'utf8').digest();
  const b = crypto.createHash('sha256').update(expected, 'utf8').digest();
  return crypto.timingSafeEqual(a, b);
}

function issueOwnerToken(): { token: string; expiresAt: number } {
  const now = Date.now();
  const expiresAt = now + SESSION_TTL_MS;
  const payload = Buffer.from(
    JSON.stringify({ role: 'owner', iat: now, exp: expiresAt }),
    'utf8'
  ).toString('base64url');
  const sig = crypto
    .createHmac('sha256', SESSION_SIGNING_SECRET)
    .update(payload)
    .digest('base64url');
  return { token: `${payload}.${sig}`, expiresAt };
}

function verifyOwnerToken(token: string): boolean {
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  if (!payload || !sig) return false;

  const expectedSig = crypto
    .createHmac('sha256', SESSION_SIGNING_SECRET)
    .update(payload)
    .digest('base64url');

  const sigBuf = Buffer.from(sig, 'utf8');
  const expectedBuf = Buffer.from(expectedSig, 'utf8');
  if (sigBuf.length !== expectedBuf.length) return false;
  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return false;

  try {
    const parsed = JSON.parse(
      Buffer.from(payload, 'base64url').toString('utf8')
    ) as { role?: string; exp?: number };
    return (
      parsed.role === 'owner' &&
      typeof parsed.exp === 'number' &&
      parsed.exp > Date.now()
    );
  } catch {
    return false;
  }
}

function extractBearerToken(req: Request): string | null {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) return null;
  const token = authHeader.slice('Bearer '.length).trim();
  return token || null;
}

function requireOwnerAuth(req: Request, res: Response, next: NextFunction) {
  const token = extractBearerToken(req);
  if (!token || !verifyOwnerToken(token)) {
    return res.status(401).json({
      error: 'هذه الميزة مخصّصة لوضع المالك فقط. يرجى فتح وضع المالك بالرمز السري أولاً.',
    });
  }
  return next();
}

// AI Studio's egress proxy substitutes __AISTUDIO_* placeholder keys in ?key= query params
// when requests reach generativelanguage.googleapis.com, whereas @google/genai sends x-goog-api-key.
const originalFetch = globalThis.fetch.bind(globalThis);
globalThis.fetch = ((
  input: Parameters<typeof globalThis.fetch>[0],
  init?: Parameters<typeof globalThis.fetch>[1]
): ReturnType<typeof globalThis.fetch> => {
  try {
    const rawUrl =
      typeof input === 'string'
        ? input
        : input instanceof URL
        ? input.toString()
        : input.url;

    if (rawUrl.includes('generativelanguage.googleapis.com')) {
      const headers = new Headers(
        init?.headers ?? (input instanceof Request ? input.headers : undefined)
      );
      const headerKey = headers.get('x-goog-api-key');
      const envKey = process.env.GEMINI_API_KEY?.trim();
      const keyToUse =
        headerKey && headerKey.startsWith('__AISTUDIO_')
          ? headerKey
          : envKey && envKey.startsWith('__AISTUDIO_')
          ? envKey
          : null;

      if (keyToUse) {
        const parsedUrl = new URL(rawUrl);
        if (!parsedUrl.searchParams.has('key')) {
          parsedUrl.searchParams.set('key', keyToUse);
        }
        headers.delete('x-goog-api-key');
        if (input instanceof Request) {
          return originalFetch(new Request(parsedUrl.toString(), input), {
            ...init,
            headers,
          });
        }
        return originalFetch(parsedUrl.toString(), {
          ...init,
          headers,
        });
      }
    }
  } catch {
    // Fall back to default fetch on unexpected input formats
  }
  return originalFetch(input, init);
}) as typeof globalThis.fetch;

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    throw new Error('مفتاح Gemini API غير مضبوط في إعدادات الخادم (GEMINI_API_KEY).');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function handleAiError(res: Response, err: unknown) {
  console.error('[Gemini API Error]', err);
  const message =
    err instanceof Error ? err.message : 'حدث خطأ غير متوقع أثناء الاتصال بالذكاء الاصطناعي.';

  if (message.includes('GEMINI_API_KEY')) {
    return res.status(503).json({ error: message });
  }
  if (
    message.includes('API_KEY_INVALID') ||
    message.includes('PERMISSION_DENIED') ||
    message.includes('UNAUTHENTICATED') ||
    message.includes('ACCESS_TOKEN_TYPE_UNSUPPORTED') ||
    message.includes('API key not valid') ||
    message.includes('"code":401')
  ) {
    return res.status(401).json({
      error:
        'مفتاح Gemini API غير صالح أو غير مفعّل. يرجى التحقق من المفتاح أو إعادة اختياره من لوحة Settings > Secrets.',
    });
  }
  if (message.includes('RESOURCE_EXHAUSTED') || message.includes('429')) {
    return res.status(429).json({
      error: 'تم تجاوز حد الطلبات مؤقتاً. يرجى المحاولة بعد قليل.',
    });
  }
  return res.status(500).json({
    error: `تعذر إتمام طلب الذكاء الاصطناعي: ${message}`,
  });
}

async function createServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '25mb' }));

  // Public stateless MCP Streamable HTTP endpoint for Claude & ChatGPT connectors
  registerMcpRoutes(app);

  // Owner Auth Status & Unlock Endpoints
  app.get('/api/owner/status', (req: Request, res: Response) => {
    const envCode = process.env.OWNER_ACCESS_CODE?.trim();
    const token = extractBearerToken(req);
    const unlocked = Boolean(token && verifyOwnerToken(token));

    if (envCode) {
      return res.json({
        unlocked,
        needsSetup: false,
        source: 'env',
      });
    }
    if (claimedPasscodeHash) {
      return res.json({
        unlocked,
        needsSetup: false,
        source: 'claimed',
      });
    }
    return res.json({
      unlocked,
      needsSetup: true,
      source: 'none',
    });
  });

  app.post('/api/owner/claim', async (req: Request, res: Response) => {
    const envCode = process.env.OWNER_ACCESS_CODE?.trim();
    if (envCode || claimedPasscodeHash) {
      return res.status(409).json({
        error: 'الرمز السري للمالك مضبوط مسبقاً ولا يمكن إعادة تعيينه من هنا.',
      });
    }

    const body = (req.body && typeof req.body === 'object' ? req.body : {}) as {
      passcode?: string;
    };
    const trimmed = typeof body.passcode === 'string' ? body.passcode.trim() : '';
    if (trimmed.length < 4) {
      return res.status(400).json({
        error: 'يرجى اختيار رمز سري لا يقل عن 4 أحرف أو أرقام.',
      });
    }

    try {
      claimedPasscodeHash = await hashPasscodeScrypt(trimmed);
      const session = issueOwnerToken();
      return res.json({
        token: session.token,
        expiresAt: session.expiresAt,
      });
    } catch {
      return res.status(500).json({
        error: 'تعذر حفظ الرمز السري على الخادم.',
      });
    }
  });

  app.post('/api/owner/unlock', async (req: Request, res: Response) => {
    const ip = getClientIp(req);
    if (isRateLimited(ip)) {
      return res.status(429).json({
        error: 'محاولات كثيرة غير صحيحة. يرجى الانتظار 15 دقيقة ثم المحاولة مجدداً.',
      });
    }

    const body = (req.body && typeof req.body === 'object' ? req.body : {}) as {
      passcode?: string;
    };
    const candidate = typeof body.passcode === 'string' ? body.passcode.trim() : '';
    if (!candidate) {
      return res.status(400).json({ error: 'يرجى إدخال الرمز السري.' });
    }

    const envCode = process.env.OWNER_ACCESS_CODE?.trim();
    if (envCode) {
      if (!verifyConstantTimeString(candidate, envCode)) {
        recordFailedAttempt(ip);
        return res.status(401).json({ error: 'الرمز السري غير صحيح.' });
      }
      clearFailedAttempts(ip);
      const session = issueOwnerToken();
      return res.json({
        token: session.token,
        expiresAt: session.expiresAt,
      });
    }

    if (!claimedPasscodeHash) {
      return res.status(409).json({
        error: 'لم يتم تعيين رمز سري للمالك بعد. يرجى إعداده الآن.',
      });
    }

    const ok = await verifyPasscodeScrypt(candidate, claimedPasscodeHash);
    if (!ok) {
      recordFailedAttempt(ip);
      return res.status(401).json({ error: 'الرمز السري غير صحيح.' });
    }

    clearFailedAttempts(ip);
    const session = issueOwnerToken();
    return res.json({
      token: session.token,
      expiresAt: session.expiresAt,
    });
  });

  // 1. AI Schedule Assistant: Colloquial Arabic -> Structured Schedule Constraints
  app.post('/api/ai/parse-preferences', requireOwnerAuth, async (req: Request, res: Response) => {
    try {
      const { prompt, currentState, coursesContext } = req.body as {
        prompt?: string;
        currentState?: {
          offDays?: string[];
          minTime?: string;
          maxTime?: string;
          sortBy?: string;
          excludeClosed?: boolean;
          preventSameDayExams?: boolean;
        };
        coursesContext?: Array<{
          key: string;
          code: string;
          title: string;
          inSidebar: boolean;
          enabled: boolean;
          preferredInstructor?: string | null;
          instructors: string[];
        }>;
      };

      if (!prompt || !prompt.trim()) {
        return res.status(400).json({ error: 'يرجى كتابة رغبتك في الجدول أولاً.' });
      }

      const compactCourses = Array.isArray(coursesContext)
        ? coursesContext.map((c) => ({
            key: c.key,
            code: c.code,
            title: c.title,
            inSidebar: Boolean(c.inSidebar),
            enabled: Boolean(c.enabled),
            preferredInstructor: c.preferredInstructor ?? null,
            instructors: Array.isArray(c.instructors) ? c.instructors : [],
          }))
        : [];

      const ai = getAiClient();
      const response = await ai.models.generateContent({
        model: GEMINI_MODEL,
        contents: `طلب الطالب: "${prompt.trim()}"

الإعدادات الحالية للجدول:
${JSON.stringify(currentState ?? {}, null, 2)}

المقررات والمحاضرون المتاحون (coursesContext):
${JSON.stringify(compactCourses)}`,
        config: {
          systemInstruction: `أنت مساعد ذكي متخصص في بناء الجداول الجامعية للطلاب في نظام بانر (Banner).
مهمتك تحليل طلب الطالب المكتوب باللهجة العامية السعودية/الخليجية أو العربية، وتحويله إلى إعدادات وقيود وتفضيلات مقررات ومحاضرين دقيقة بصيغة JSON.

قواعد التحويل المهمة:
1. رموز الأيام (offDays):
   - الأحد = "U"
   - الاثنين = "M"
   - الثلاثاء = "T"
   - الأربعاء = "W"
   - الخميس = "R"
   - إذا طلب الطالب يوماً أوف (مثلاً "أبي الخميس أوف" أو "أوف الأحد والأربعاء")، ضعه في offDays.
   - إذا طلب إلغاء أوف يوم معين أو قال "بدون أوف"، فعدّل offDays وفقاً لذلك.
   - إذا لم يذكر الأيام في طلبه، حافظ على offDays الحالية.
2. الأوقات (minTime و maxTime بالدقائق من منتصف الليل كنص رقمي):
   - 7:00 صباحاً = "420"
   - 8:00 صباحاً = "480"
   - 9:00 صباحاً = "540"
   - 10:00 صباحاً = "600"
   - 11:00 صباحاً = "660"
   - 12:00 ظهراً = "720"
   - 1:00 ظهراً = "780"
   - 2:00 ظهراً = "840"
   - 3:00 عصراً = "900"
   - 4:00 عصراً = "960"
   - 5:00 مساءً = "1020"
   - 6:00 مساءً = "1080"
   - 8:00 مساءً = "1200"
   - 10:00 مساءً = "1320"
   - مثال: "دوامي يبدأ بعد 9" -> minTime = "540". "أخلص قبل 2" -> maxTime = "840". "دوام صباحي" -> minTime = "420", maxTime = "780". "دوام مسائي" -> minTime = "780", maxTime = "1320".
   - يجب أن يكون minTime بين "420" و "1260"، و maxTime بين "480" و "1320"، وأن يكون maxTime أكبر من minTime. إذا لم يُذكر وقت محدد، حافظ على القيمة الحالية.
3. الشعب المغلقة (excludeClosed):
   - "فقط الشعب المفتوحة" / "شيل المغلقة" / "استبعد المغلقة" -> true
   - "عادي مغلقة" / "اعرض المغلقة" / "فعّل الشعب المغلقة" -> false
   - إن لم يُذكر، حافظ على القيمة الحالية.
4. تعارض يوم الاختبار النهائي (preventSameDayExams):
   - "لا تحط اختبارين بنفس اليوم" / "امنع تعارض الفاينل" -> true
   - "عادي اختبارين بنفس اليوم" / "اسمح باختبارين بنفس اليوم" -> false
   - إن لم يُذكر، حافظ على القيمة الحالية.
5. الترتيب والتفضيلات (sortBy و preferences):
   - "أخلص بدري" / "انتهاء مبكر" / "صباحي" -> sortBy = "early", preferEarly = true
   - "أبدأ متأخر" / "ما أبي قومة بدري" -> sortBy = "late", preferLate = true
   - "بدون فراغات" / "محاضرات متتالية" / "بدون بريكات" / "مضغوط" -> sortBy = "compact", preferCompact = true
   - "أقل أيام" / "أكبر عدد أوفات" -> sortBy = "days", preferFewerDays = true
6. اختيار المحاضرين وتفعيل المقررات (instructorPreferences و enableCourseKeys و disableCourseKeys و clearAllInstructorFilters):
   - ابحث في coursesContext عن المقررات والمحاضرين بدقة:
     * كل مقرر له حقل "key" فريد (مثل "1358::فقه الأسرة 1")، وقائمة "instructors" بأسماء المحاضرين الذين يدرسونه.
     * إذا طلب الطالب محاضراً معيناً لمقرر معين (مثلاً "أبي د. محمد النفيسة يدرسني فقه الأسرة 1" أو "خل الدكتور فلان لمادة كذا")، أو ذكر اسم محاضر معروف لمقرر واحد فقط في coursesContext:
       - ضع في instructorPreferences عنصراً يحتوي على "courseKey" المطابق تماماً لحقل "key" في coursesContext، و"instructor" بالاسم المطابق من قائمة "instructors" إن وجد (أو الاسم الذي كتبه الطالب).
       - وأضف نفس الـ "key" إلى enableCourseKeys إذا كان المقرر غير موجود في القائمة (inSidebar=false) أو معطلاً (enabled=false) حتى يتم إضافته وتفعيله تلقائياً.
     * إذا طلب الطالب إلغاء تخصيص المحاضر لمقرر معين (مثلاً "الغ تحديد المحاضر في فقه الأسرة 1")، ضعه في instructorPreferences مع instructor = "".
     * إذا طلب الطالب إلغاء تخصيص جميع المحاضرين (مثلاً "بدون تحديد دكاترة" / "فك حصر المحاضرين"), ضع clearAllInstructorFilters = true.
     * إذا طلب الطالب إضافة أو تفعيل مقرر معين من المخزن، أضف "key" إلى enableCourseKeys. وإذا طلب حذف/تعطيل مقرر، أضف "key" إلى disableCourseKeys.
     * إذا لم يذكر محاضرين أو مقررات معينة، اترك هذه القوائم فارغة [].
7. تركيب بقية المقررات المتوافقة تلقائياً (autoFillTotalCourses):
   - هذا الحقل رقم صحيح (0 إذا لم يكن مطلوباً).
   - متى تجعله > 0؟
     * إذا طلب الطالب صراحة إضافة/اختيار مقررات جديدة من المخزن لتكملة جدوله (مثلاً "اختر لي 5 مواد متوافقة" أو "ركب لي 4 مقررات من المخزن") -> اجعل autoFillTotalCourses يساوي العدد المطلوب (أو 4 كحد افتراضي إذا لم يذكر رقماً).
     * أو إذا قال "والباقي ركب المقررات المناسبة/الراكبة" وكان عدد المقررات المفعلة حالياً (enabled=true بعد حساب enableCourseKeys) أقل من 2 -> اجعل autoFillTotalCourses = 4.
     * أما إذا كان لدى الطالب مسبقاً مقرران مفعلان أو أكثر (enabled >= 2) وقال فقط "والباقي حدد/ركب المقررات على ذلك" دون طلب إضافة مواد جديدة من المخزن، فاجعل autoFillTotalCourses = 0 لأن خوارزمية الجدول ستقوم تلقائياً بتركيب شعب بقية مقرراته المفعلة بدون تعارض مع المحاضر المختار!
8. explanation: اكتب رسالة قصيرة وواضحة بالعربية (جملة إلى جملتين) تلخص ما تم تطبيقه فعلياً على الجدول والمحاضرين.`,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              offDays: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'مصفوفة رموز أيام الإجازة من: U, M, T, W, R',
              },
              minTime: {
                type: Type.STRING,
                description: 'بداية الدوام بالدقائق كنص بين 420 و 1260',
              },
              maxTime: {
                type: Type.STRING,
                description: 'نهاية الدوام بالدقائق كنص بين 480 و 1320',
              },
              excludeClosed: {
                type: Type.BOOLEAN,
                description: 'استبعاد الشعب المغلقة',
              },
              preventSameDayExams: {
                type: Type.BOOLEAN,
                description: 'منع اختبارين نهائيين في نفس اليوم',
              },
              sortBy: {
                type: Type.STRING,
                description: 'أحد القيم: early, late, compact, days',
              },
              preferences: {
                type: Type.OBJECT,
                properties: {
                  preferEarly: { type: Type.BOOLEAN },
                  preferLate: { type: Type.BOOLEAN },
                  preferCompact: { type: Type.BOOLEAN },
                  preferFewerDays: { type: Type.BOOLEAN },
                },
              },
              instructorPreferences: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    courseKey: { type: Type.STRING },
                    instructor: { type: Type.STRING },
                  },
                  required: ['courseKey', 'instructor'],
                },
                description: 'تحديد المحاضر المطلوب لكل مقرر عبر courseKey',
              },
              clearAllInstructorFilters: {
                type: Type.BOOLEAN,
                description: 'إلغاء حصر المحاضرين عن كل المقررات',
              },
              enableCourseKeys: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'مفاتيح المقررات المطلوب إضافتها أو تفعيلها',
              },
              disableCourseKeys: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'مفاتيح المقررات المطلوب تعطيلها',
              },
              autoFillTotalCourses: {
                type: Type.INTEGER,
                description: 'إجمالي المقررات المطلوب إكمالها تلقائياً من المخزن (0 إذا لا يلزم)',
              },
              explanation: {
                type: Type.STRING,
                description: 'ملخص قصير باللغة العربية يوضح التعديلات التي طُبّقت',
              },
            },
            required: [
              'offDays',
              'minTime',
              'maxTime',
              'excludeClosed',
              'preventSameDayExams',
              'sortBy',
              'preferences',
              'explanation',
            ],
          },
        },
      });

      const rawText = (response.text ?? '').trim() || '{}';
      const parsed = JSON.parse(rawText);
      return res.json(parsed);
    } catch (err) {
      return handleAiError(res, err);
    }
  });

  // 2. Smart Conflict Explainer
  app.post('/api/ai/explain-conflict', requireOwnerAuth, async (req: Request, res: Response) => {
    try {
      const { courses, constraints } = req.body as {
        courses?: unknown[];
        constraints?: Record<string, unknown>;
      };

      if (!Array.isArray(courses) || courses.length === 0) {
        return res.status(400).json({ error: 'لا توجد مقررات مفعلة لتحليل التعارض.' });
      }

      const ai = getAiClient();
      const response = await ai.models.generateContent({
        model: GEMINI_MODEL,
        contents: `القيود الحالية:
${JSON.stringify(constraints ?? {}, null, 2)}

المقررات المفعلة وشعبها (الأوقات بالدقائق من منتصف الليل؛ الأيام: U=الأحد, M=الاثنين, T=الثلاثاء, W=الأربعاء, R=الخميس):
${JSON.stringify(courses, null, 2)}`,
        config: {
          systemInstruction: `أنت مستشار أكاديمي ذكي متخصص في حل تعارضات الجداول الجامعية لنظام بانر.
نتيجة توليد الجداول كانت (0) أي لا يوجد أي توليفة خالية من التعارض في ظل القيود الحالية.

حلّل البيانات بدقة شديدة (تحقق من:
- هل كل شعب مقرر معين مستبعدة بسبب أيام الأوف offDays أو نطاق الوقت minTime..maxTime أو استبعاد الشعب المغلقة excludeClosed أو التثبيت pinnedCrn؟
- هل هناك تعارض مباشر في أوقات المحاضرات بين مقررين أو أكثر؟
- هل هناك تعارض في أوقات الاختبارات النهائية أو تكرار الاختبار النهائي في نفس اليوم مع تفعيل preventSameDayExams؟)

قدّم تحليلاً واضحاً ومبسطاً باللغة العربية مع اقتراحات عملية قابلة للتطبيق مباشرة.
أنواع actionType المتاحة للاقتراحات:
- "remove_off_day": لإلغاء يوم أوف محدد، ضع رمز اليوم (U أو M أو T أو W أو R) في actionValue.
- "include_closed": لتفعيل الشعب المغلقة (excludeClosed = false)، ضع "false" في actionValue.
- "widen_time": لتوسيع نطاق الوقت، ضع "min,max" بالدقائق في actionValue مثل "420,1320".
- "allow_same_day_exams": للسماح باختبارين في نفس اليوم، ضع "false" في actionValue.
- "unpin_section": لإلغاء تثبيت شعبة مقرر معين، ضع رمز المقرر (course.code) في actionValue.
- "disable_course": لتعطيل مقرر مسبب للتعارض مؤقتاً، ضع رمز المقرر (course.code) في actionValue.
- "info": لنصيحة عامة بدون زر تطبيق آلي (ضع "" في actionValue).`,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              summary: {
                type: Type.STRING,
                description: 'ملخص واضح ومباشر بالعربية لسبب عدم وجود جداول متوافقة',
              },
              causes: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING },
                    detail: { type: Type.STRING },
                    involvedCourses: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                    },
                  },
                  required: ['title', 'detail', 'involvedCourses'],
                },
              },
              suggestions: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    label: { type: Type.STRING },
                    description: { type: Type.STRING },
                    actionType: { type: Type.STRING },
                    actionValue: { type: Type.STRING },
                  },
                  required: ['label', 'description', 'actionType', 'actionValue'],
                },
              },
            },
            required: ['summary', 'causes', 'suggestions'],
          },
        },
      });

      const rawText = (response.text ?? '').trim() || '{}';
      const parsed = JSON.parse(rawText);
      return res.json(parsed);
    } catch (err) {
      return handleAiError(res, err);
    }
  });

  // 3. Smart Vision / PDF Banner Extractor
  app.post('/api/ai/extract-banner', requireOwnerAuth, async (req: Request, res: Response) => {
    try {
      const { fileBase64, mimeType } = req.body as {
        fileBase64?: string;
        mimeType?: string;
      };

      if (!fileBase64 || !mimeType) {
        return res.status(400).json({ error: 'يرجى إرفاق صورة أو ملف PDF صحيح.' });
      }

      const allowedMime = [
        'image/png',
        'image/jpeg',
        'image/jpg',
        'image/webp',
        'application/pdf',
      ];
      if (!allowedMime.includes(mimeType)) {
        return res.status(400).json({
          error: 'صيغة الملف غير مدعومة. الصيغ المدعومة: PNG, JPG, WEBP, PDF.',
        });
      }

      const ai = getAiClient();
      const response = await ai.models.generateContent({
        model: GEMINI_MODEL,
        contents: {
          parts: [
            {
              inlineData: {
                mimeType,
                data: fileBase64,
              },
            },
            {
              text: `استخرج جميع الشعب الدراسية والمحاضرات والاختبارات النهائية الظاهرة في هذه الصورة أو ملف PDF (من نظام بانر الجامعي أو جدول اختبارات) وحوّلها بدقة إلى قائمة JSON.

قواعد مهمة للاستخراج:
1. crn: الرقم المرجعي للشعبة (مثل "23322"). إذا لم يظهر رقم مرجعي واضح، استنتجه من رقم الشعبة أو أنشئ معرفاً فريداً قصيراً.
2. course: رمز المقرر (مثل "1358" أو "CS101").
3. title: اسم المقرر بالعربية أو الإنجليزية كما يظهر.
4. section: رقم الشعبة (إن وجد، وإلا "").
5. instructor: اسم المحاضر (إن وجد، وإلا "").
6. status: حالة الشعبة أو المقاعد المتبقية (مثل "مفتوحة" أو "مغلقة" أو النص الظاهر للمقاعد).
7. isClosed: true إذا كانت الشعبة مغلقة أو مكتملة المقاعد (0 متبقي / Closed / مغلقة)، و false إذا كانت مفتوحة.
8. meetings: مصفوفة تحتوي على كل أوقات المحاضرات (type: "CLASS") وأوقات الاختبار النهائي (type: "FINAL").
   - day: رمز اليوم بحرف واحد فقط:
     الأحد = "U", الاثنين = "M", الثلاثاء = "T", الأربعاء = "W", الخميس = "R", السبت = "S".
     (إذا كان اليوم مكتوباً كأكثر من حرف مثل "UM" أو "الأحد والثلاثاء"، أنشئ عنصر meeting منفصلاً لكل يوم!).
   - date: تاريخ الاختبار إن وجد (للنوع FINAL)، وإلا "".
   - startMin و endMin: الوقت بالدقائق من منتصف الليل (أعداد صحيحة):
     مثال: 08:00 ص = 480، 08:50 ص = 530، 12:00 م = 720، 01:00 م = 780، 07:00 م = 1140.
   - تأكد من تحويل نظام 12 ساعة (AM/PM أو ص/م) بشكل صحيح إلى دقائق من منتصف الليل.`,
            },
          ],
        },
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                crn: { type: Type.STRING },
                course: { type: Type.STRING },
                title: { type: Type.STRING },
                section: { type: Type.STRING },
                instructor: { type: Type.STRING },
                status: { type: Type.STRING },
                isClosed: { type: Type.BOOLEAN },
                meetings: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      type: { type: Type.STRING },
                      day: { type: Type.STRING },
                      date: { type: Type.STRING },
                      startMin: { type: Type.INTEGER },
                      endMin: { type: Type.INTEGER },
                    },
                    required: ['type', 'day', 'startMin', 'endMin'],
                  },
                },
              },
              required: ['crn', 'course', 'title', 'meetings'],
            },
          },
        },
      });

      const rawText = (response.text ?? '').trim() || '[]';
      const parsed = JSON.parse(rawText);
      return res.json({ sections: Array.isArray(parsed) ? parsed : [] });
    } catch (err) {
      return handleAiError(res, err);
    }
  });

  // Ensure unknown /api/* paths always return JSON instead of falling through
  app.all('/api/*', (_req: Request, res: Response) => {
    return res.status(404).json({ error: 'نقطة النهاية المطلوبة غير موجودة.' });
  });

  // Global JSON error handler for Express middleware errors (e.g., invalid JSON or 413 payload too large)
  app.use((err: unknown, req: Request, res: Response, next: NextFunction) => {
    if (res.headersSent) {
      return next(err);
    }
    const errObj = err as { type?: string; status?: number; message?: string };
    if (errObj?.type === 'entity.too.large' || errObj?.status === 413) {
      return res.status(413).json({
        error: 'حجم الملف أو الطلب كبير جداً (الحد الأقصى 25 ميجابايت). يرجى تصغير الملف.',
      });
    }
    if (errObj?.type === 'entity.parse.failed' || errObj?.status === 400) {
      return res.status(400).json({
        error: 'صيغة البيانات المرسلة غير صالحة.',
      });
    }
    if (req.path.startsWith('/api/')) {
      return res.status(errObj?.status || 500).json({
        error: errObj?.message || 'حدث خطأ داخلي في الخادم.',
      });
    }
    return next(err);
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      const resolveOrigin = (req: Request) => {
        const envOrigin = process.env.APP_URL?.trim().replace(/\/+$/, '');
        const host = req.get('host');
        return envOrigin || (host ? `${req.protocol}://${host}` : '');
      };
      const escapeHtmlAttr = (val: string) =>
        val
          .replace(/&/g, '&amp;')
          .replace(/"/g, '&quot;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;');

      app.get('/robots.txt', (req, res) => {
        const origin = resolveOrigin(req);
        const sitemapLine = origin
          ? `Sitemap: ${origin}/sitemap.xml`
          : 'Sitemap: /sitemap.xml';
        return res
          .type('text/plain')
          .send(`User-agent: *\nAllow: /\n\n${sitemapLine}\n`);
      });

      app.get('/sitemap.xml', (req, res) => {
        const origin = resolveOrigin(req);
        const loc = escapeHtmlAttr(origin ? `${origin}/` : '/');
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${loc}</loc>\n    <changefreq>daily</changefreq>\n    <priority>1.0</priority>\n  </url>\n</urlset>\n`;
        return res.type('application/xml').send(xml);
      });

      const indexHtmlPath = path.join(distPath, 'index.html');
      const cachedIndexHtml = fs.existsSync(indexHtmlPath)
        ? fs.readFileSync(indexHtmlPath, 'utf8')
        : null;
      app.use(express.static(distPath, { index: false }));
      app.get('*', (req, res) => {
        if (!cachedIndexHtml) {
          return res.sendFile(indexHtmlPath);
        }
        const origin = resolveOrigin(req);
        if (!origin) {
          return res.type('html').send(cachedIndexHtml);
        }
        const ogImageUrl = escapeHtmlAttr(`${origin}/og-image.jpg`);
        const escapedUrl = escapeHtmlAttr(`${origin}${req.path === '/' ? '' : req.path}`);
        let html = cachedIndexHtml.replace(
          /content="\/og-image\.jpg"/g,
          `content="${ogImageUrl}"`
        );
        if (!html.includes('property="og:url"')) {
          html = html.replace(
            '<meta property="og:type" content="website" />',
            `<meta property="og:type" content="website" />\n    <meta property="og:url" content="${escapedUrl}" />`
          );
        }
        if (!html.includes('rel="canonical"')) {
          html = html.replace(
            '<meta property="og:type" content="website" />',
            `<meta property="og:type" content="website" />\n    <link rel="canonical" href="${escapedUrl}" />`
          );
        }
        return res.type('html').send(html);
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
