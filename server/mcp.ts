import type { Express, Request, Response } from 'express';
import { DEFAULT_COURSE_BANK } from '../src/data/defaultCourseBank.ts';
import type { BankCourse, Course, DayCode, Section, SortBy } from '../src/types/schedule.ts';
import {
  dayLabel,
  finalsConflict,
  formatCompactMeetings,
  formatHijriDate,
  formatMinutes,
  formatShortGregorianDate,
  generateSchedules,
  getCourseKey,
  getCourseSeatSummary,
  instructorMatches,
  meetingsConflict,
  normalizeArabicName,
} from '../src/utils/scheduleEngine.ts';

const SUPPORTED_PROTOCOL_VERSIONS = [
  '2025-11-25',
  '2025-06-18',
  '2025-03-26',
  '2024-11-05',
];

const DEFAULT_PROTOCOL_VERSION = '2025-03-26';

const VALID_DAYS: DayCode[] = ['U', 'M', 'T', 'W', 'R'];
const VALID_SORT_BY: SortBy[] = ['early', 'late', 'compact', 'days'];

const DAY_ALIAS_MAP: Record<string, DayCode> = {
  U: 'U',
  SUNDAY: 'U',
  SUN: 'U',
  الأحد: 'U',
  الاحد: 'U',
  احد: 'U',
  ح: 'U',
  M: 'M',
  MONDAY: 'M',
  MON: 'M',
  الاثنين: 'M',
  الإثنين: 'M',
  اثنين: 'M',
  ن: 'M',
  T: 'T',
  TUESDAY: 'T',
  TUE: 'T',
  الثلاثاء: 'T',
  ثلاثاء: 'T',
  ث: 'T',
  W: 'W',
  WEDNESDAY: 'W',
  WED: 'W',
  الأربعاء: 'W',
  الاربعاء: 'W',
  اربعاء: 'W',
  ر: 'W',
  R: 'R',
  THURSDAY: 'R',
  THU: 'R',
  الخميس: 'R',
  خميس: 'R',
  خ: 'R',
};

// Lightweight per-IP rate limiter for public read-only /mcp endpoint
const mcpHitsByIp = new Map<string, { count: number; resetAt: number }>();
const MCP_RATE_LIMIT_MAX = 120;
const MCP_RATE_LIMIT_WINDOW_MS = 60 * 1000;

function getClientIp(req: Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim()) {
    return forwarded.split(',')[0].trim();
  }
  return req.ip || 'unknown';
}

function isMcpRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = mcpHitsByIp.get(ip);
  if (!entry || now > entry.resetAt) {
    mcpHitsByIp.set(ip, { count: 1, resetAt: now + MCP_RATE_LIMIT_WINDOW_MS });
    // Occasional cleanup to prevent unbounded growth
    if (mcpHitsByIp.size > 2000) {
      for (const [k, v] of mcpHitsByIp.entries()) {
        if (now > v.resetAt) mcpHitsByIp.delete(k);
      }
    }
    return false;
  }
  entry.count += 1;
  return entry.count > MCP_RATE_LIMIT_MAX;
}

function resolvePublicBaseUrl(req: Request): string {
  const configured = process.env.PUBLIC_APP_URL?.trim();
  if (configured) {
    try {
      const parsed = new URL(configured);
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
        return `${parsed.protocol}//${parsed.host}`;
      }
    } catch {
      // fall through to request headers
    }
  }

  const forwardedProto = req.headers['x-forwarded-proto'];
  const rawProto =
    typeof forwardedProto === 'string'
      ? forwardedProto.split(',')[0].trim().toLowerCase()
      : req.protocol;
  const proto = rawProto === 'http' ? 'http' : 'https';

  const forwardedHost = req.headers['x-forwarded-host'];
  const rawHost =
    typeof forwardedHost === 'string'
      ? forwardedHost.split(',')[0].trim()
      : req.get('host') || 'localhost:3000';

  // Strict host validation to prevent header injection in generated links
  const safeHost = /^[a-zA-Z0-9.-]+(:\d{1,5})?$/.test(rawHost)
    ? rawHost
    : 'localhost:3000';

  return `${proto}://${safeHost}`;
}

function sanitizeString(value: unknown, maxLen = 120): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function sanitizeStringArray(value: unknown, maxItems = 30, maxLen = 120): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is string => typeof item === 'string')
    .map((item) => item.trim().slice(0, maxLen))
    .filter(Boolean)
    .slice(0, maxItems);
}

function parseDayCode(raw: string): DayCode | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const upper = trimmed.toUpperCase();
  return DAY_ALIAS_MAP[upper] ?? DAY_ALIAS_MAP[trimmed] ?? null;
}

function parseTimeToMinutes(value: unknown, fallback: number): number {
  if (typeof value === 'number' && Number.isFinite(value)) {
    return Math.max(420, Math.min(1380, Math.round(value)));
  }
  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (!trimmed) return fallback;
    if (/^\d{1,4}$/.test(trimmed)) {
      const n = Number(trimmed);
      if (n >= 0 && n <= 23) return Math.max(420, Math.min(1380, n * 60));
      return Math.max(420, Math.min(1380, n));
    }
    const hhmm = trimmed.match(/^(\d{1,2}):(\d{2})$/);
    if (hhmm) {
      const h = Number(hhmm[1]);
      const m = Number(hhmm[2]);
      if (h >= 0 && h <= 23 && m >= 0 && m <= 59) {
        return Math.max(420, Math.min(1380, h * 60 + m));
      }
    }
  }
  return fallback;
}

function parseSortBy(value: unknown): SortBy {
  if (typeof value === 'string' && VALID_SORT_BY.includes(value as SortBy)) {
    return value as SortBy;
  }
  return 'early';
}

function buildKhuttaDeepLink(
  baseUrl: string,
  crns: string[],
  options?: {
    offDays?: DayCode[];
    minTime?: number;
    maxTime?: number;
    sortBy?: SortBy;
    excludeClosed?: boolean;
    preventSameDayExams?: boolean;
  }
): string {
  const params = new URLSearchParams();
  const cleanCrns = Array.from(
    new Set(crns.map((c) => c.trim()).filter((c) => /^[a-zA-Z0-9_-]{1,20}$/.test(c)))
  ).slice(0, 20);
  if (cleanCrns.length > 0) {
    params.set('crns', cleanCrns.join(','));
  }
  if (options?.offDays && options.offDays.length > 0) {
    params.set('off', options.offDays.join(','));
  }
  if (typeof options?.minTime === 'number' && options.minTime !== 420) {
    params.set('min', String(options.minTime));
  }
  if (typeof options?.maxTime === 'number' && options.maxTime !== 1380) {
    params.set('max', String(options.maxTime));
  }
  if (options?.sortBy && options.sortBy !== 'early') {
    params.set('sort', options.sortBy);
  }
  if (options?.excludeClosed === true) {
    params.set('closed', '0');
  }
  if (options?.preventSameDayExams === false) {
    params.set('exams', 'allow');
  }
  const qs = params.toString();
  return qs ? `${baseUrl}/?${qs}` : `${baseUrl}/`;
}

function summarizeFinals(finals: Section['finals']) {
  return finals.map((f) => ({
    day: f.day ? dayLabel(f.day) : '',
    gregorian_date: f.date ? formatShortGregorianDate(f.date) : '',
    hijri_date: f.date ? formatHijriDate(f.date) : '',
    iso_date: f.date || '',
    start: formatMinutes(f.startMin),
    end: formatMinutes(f.endMin),
    start_min: f.startMin,
    end_min: f.endMin,
  }));
}

function serializeSection(sec: Section) {
  return {
    crn: sec.crn,
    section: sec.section || '',
    instructor: sec.instructor || 'غير محدد',
    status: sec.status || (sec.isClosed ? 'مغلقة' : 'مفتوحة'),
    is_closed: sec.isClosed,
    meetings_text:
      sec.meetings.length > 0 ? formatCompactMeetings(sec.meetings) : 'عن بُعد / بدون وقت محاضرة محدد',
    meetings: sec.meetings.map((m) => ({
      day_code: m.day,
      day: dayLabel(m.day),
      start: formatMinutes(m.startMin),
      end: formatMinutes(m.endMin),
      start_min: m.startMin,
      end_min: m.endMin,
    })),
    finals: summarizeFinals(sec.finals),
  };
}

function findMatchingBankCourses(query: string): BankCourse[] {
  const trimmed = query.trim();
  if (!trimmed) return DEFAULT_COURSE_BANK;
  const normQuery = normalizeArabicName(trimmed);
  const lower = trimmed.toLowerCase();

  return DEFAULT_COURSE_BANK.filter((course) => {
    if (course.code.toLowerCase() === lower || course.code.toLowerCase().includes(lower)) {
      return true;
    }
    if (normalizeArabicName(course.title).includes(normQuery)) {
      return true;
    }
    if (getCourseKey(course).toLowerCase() === lower) {
      return true;
    }
    return course.sections.some((sec) => instructorMatches(sec.instructor, trimmed));
  });
}

function resolveCourseByIdentifier(identifier: string): BankCourse | null {
  const trimmed = identifier.trim();
  if (!trimmed) return null;

  // 1. Exact course key "code::title"
  const byKey = DEFAULT_COURSE_BANK.find((c) => getCourseKey(c) === trimmed);
  if (byKey) return byKey;

  // 2. Exact course code
  const byCode = DEFAULT_COURSE_BANK.find(
    (c) => c.code.toLowerCase() === trimmed.toLowerCase()
  );
  if (byCode) return byCode;

  // 3. Exact normalized Arabic title
  const norm = normalizeArabicName(trimmed);
  if (norm) {
    const byExactTitle = DEFAULT_COURSE_BANK.find(
      (c) => normalizeArabicName(c.title) === norm
    );
    if (byExactTitle) return byExactTitle;

    const byPartialTitle = DEFAULT_COURSE_BANK.find((c) =>
      normalizeArabicName(c.title).includes(norm)
    );
    if (byPartialTitle) return byPartialTitle;
  }

  return null;
}

function findSectionByCrn(crn: string): { course: BankCourse; section: Section } | null {
  const trimmed = crn.trim();
  for (const course of DEFAULT_COURSE_BANK) {
    const section = course.sections.find((s) => s.crn === trimmed);
    if (section) return { course, section };
  }
  return null;
}

interface McpToolDefinition {
  name: string;
  title: string;
  description: string;
  inputSchema: Record<string, unknown>;
  annotations: {
    readOnlyHint: boolean;
    destructiveHint: boolean;
    idempotentHint: boolean;
    openWorldHint: boolean;
  };
}

const MCP_TOOLS: McpToolDefinition[] = [
  {
    name: 'list_courses',
    title: 'استعراض والبحث في المقررات',
    description:
      'يبحث ويستعرض المقررات المتاحة في دليل منصة «خُطّة» لكلية الشريعة مع عدد الشعب المفتوحة والمغلقة وأسماء المحاضرين ومواعيد الاختبارات النهائية. Searches Khutta Sharia College courses by code, Arabic title, or instructor name.',
    inputSchema: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description:
            'كلمة بحث اختيارية (رمز المقرر مثل 1358، أو اسم المقرر مثل فقه الأسرة، أو اسم الدكتور).',
        },
        limit: {
          type: 'integer',
          minimum: 1,
          maximum: 50,
          description: 'الحد الأقصى للنتائج (الافتراضي 25).',
        },
      },
      additionalProperties: false,
    },
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
  },
  {
    name: 'get_course_sections',
    title: 'جلب شعب مقرر معين',
    description:
      'يعرض كافة شعب مقرر محدد بأرقامها المرجعية (CRN)، المحاضر، المقاعد المتبقية، أوقات المحاضرات، وتاريخ الاختبار النهائي (هجري وميلادي). Gets detailed sections for a course.',
    inputSchema: {
      type: 'object',
      properties: {
        course: {
          type: 'string',
          description: 'رمز المقرر أو اسمه (مثال: 1358 أو فقه القضاء أو 1358::فقه الأسرة 1).',
        },
        instructor: {
          type: 'string',
          description: 'اختياري: تصفية الشعب حسب اسم المحاضر.',
        },
        only_open: {
          type: 'boolean',
          description: 'اختياري: عرض الشعب المفتوحة فقط.',
        },
      },
      required: ['course'],
      additionalProperties: false,
    },
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
  },
  {
    name: 'generate_schedules',
    title: 'توليد أفضل الجداول بدون تعارض',
    description:
      'يشغّل محرك منصة «خُطّة» لتوليد جداول دراسية خالية من التعارض حسب المقررات المختارة والقيود (أيام الإجازة، نطاق الوقت، استبعاد المغلق، منع اختبارين بنفس اليوم، تفضيل الدكاترة، والترتيب)، ويعيد رابطاً مباشراً يفتح الجدول داخل خُطّة. Generates ranked conflict-free schedules with deep links.',
    inputSchema: {
      type: 'object',
      properties: {
        courses: {
          type: 'array',
          items: { type: 'string' },
          minItems: 1,
          maxItems: 12,
          description: 'قائمة رموز أو أسماء المقررات المطلوبة (مثال: ["1451", "1358", "1457"]).',
        },
        off_days: {
          type: 'array',
          items: { type: 'string' },
          description:
            'أيام الإجازة المطلوبة (U=الأحد, M=الاثنين, T=الثلاثاء, W=الأربعاء, R=الخميس أو أسماء الأيام بالعربية).',
        },
        min_time: {
          type: 'string',
          description: 'أبكر وقت لبداية المحاضرات (مثل "08:00" أو "480"). الافتراضي "07:00".',
        },
        max_time: {
          type: 'string',
          description: 'أقصى وقت لنهاية المحاضرات (مثل "14:00" أو "840"). الافتراضي "23:00".',
        },
        exclude_closed: {
          type: 'boolean',
          description: 'استبعاد الشعب المغلقة. الافتراضي false.',
        },
        prevent_same_day_exams: {
          type: 'boolean',
          description: 'منع وجود اختبارين نهائيين في نفس اليوم. الافتراضي true.',
        },
        sort_by: {
          type: 'string',
          enum: ['early', 'late', 'compact', 'days'],
          description:
            'طريقة الترتيب: early (ينتهي مبكراً), late (يبدأ متأخراً), compact (أقل فراغات), days (أقل أيام دوام).',
        },
        preferred_instructors: {
          type: 'object',
          additionalProperties: { type: 'string' },
          description:
            'اختياري: ربط رمز أو اسم المقرر باسم الدكتور المفضل (مثال: {"1358": "النفيسة"}).',
        },
        pinned_crns: {
          type: 'array',
          items: { type: 'string' },
          description: 'اختياري: أرقام مرجعية (CRN) يجب تثبيتها داخل الجدول.',
        },
        excluded_crns: {
          type: 'array',
          items: { type: 'string' },
          description: 'اختياري: أرقام مرجعية (CRN) يجب استبعادها من الجدول.',
        },
        limit: {
          type: 'integer',
          minimum: 1,
          maximum: 10,
          description: 'عدد الجداول المقترحة المطلوب إرجاعها (الافتراضي 5).',
        },
      },
      required: ['courses'],
      additionalProperties: false,
    },
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
  },
  {
    name: 'check_schedule_conflicts',
    title: 'فحص تعارضات مجموعة شعب',
    description:
      'يتحقق من قائمة أرقام مرجعية (CRN) لمعرفة إن كان فيها تعارض في أوقات المحاضرات أو الاختبارات النهائية أو شعب مغلقة، ويعيد رابط فتحها في «خُطّة». Checks conflicts across selected CRNs.',
    inputSchema: {
      type: 'object',
      properties: {
        crns: {
          type: 'array',
          items: { type: 'string' },
          minItems: 1,
          maxItems: 15,
          description: 'قائمة الأرقام المرجعية (CRN) المراد فحصها.',
        },
        prevent_same_day_exams: {
          type: 'boolean',
          description: 'اعتبار اختبارين نهائيين في نفس اليوم تعارضاً. الافتراضي true.',
        },
      },
      required: ['crns'],
      additionalProperties: false,
    },
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
  },
  {
    name: 'build_khutta_link',
    title: 'إنشاء رابط جدول جاهز في خُطّة',
    description:
      'يحوّل مجموعة أرقام مرجعية (CRN) إلى رابط مباشر يفتح الجدول مرسوماً وجاهزاً داخل موقع «خُطّة». Builds a ready deep-link URL to view selected CRNs in Khutta.',
    inputSchema: {
      type: 'object',
      properties: {
        crns: {
          type: 'array',
          items: { type: 'string' },
          minItems: 1,
          maxItems: 15,
          description: 'قائمة الأرقام المرجعية (CRN) لفتحها في الجدول.',
        },
        off_days: {
          type: 'array',
          items: { type: 'string' },
          description: 'اختياري: أيام الإجازة المحددة (U, M, T, W, R).',
        },
        min_time: {
          type: 'string',
          description: 'اختياري: بداية الدوام (مثل 08:00 أو 480).',
        },
        max_time: {
          type: 'string',
          description: 'اختياري: نهاية الدوام (مثل 14:00 أو 840).',
        },
        sort_by: {
          type: 'string',
          enum: ['early', 'late', 'compact', 'days'],
          description: 'اختياري: ترتيب الجداول.',
        },
      },
      required: ['crns'],
      additionalProperties: false,
    },
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
  },
];

function executeTool(
  name: string,
  args: Record<string, unknown>,
  baseUrl: string
): { content: { type: 'text'; text: string }[]; isError?: boolean } {
  const ok = (payload: unknown) => ({
    content: [{ type: 'text' as const, text: JSON.stringify(payload, null, 2) }],
  });
  const fail = (message: string) => ({
    isError: true,
    content: [{ type: 'text' as const, text: message }],
  });

  if (name === 'list_courses') {
    const query = sanitizeString(args.query, 100);
    const limitRaw = typeof args.limit === 'number' ? Math.floor(args.limit) : 25;
    const limit = Math.max(1, Math.min(50, Number.isFinite(limitRaw) ? limitRaw : 25));

    const matched = findMatchingBankCourses(query);
    const items = matched.slice(0, limit).map((course) => {
      const seatSummary = getCourseSeatSummary(course.sections);
      const closedCount = course.sections.filter((s) => s.isClosed).length;
      const openCount = course.sections.length - closedCount;
      const instructors = Array.from(
        new Set(course.sections.map((s) => s.instructor?.trim()).filter(Boolean))
      );
      const sampleFinal = course.sections.find((s) => s.finals.length > 0)?.finals ?? [];
      return {
        key: getCourseKey(course),
        code: course.code,
        title: course.title,
        total_sections: course.sections.length,
        open_sections: openCount,
        closed_sections: closedCount,
        remaining_seats: seatSummary.hasSeatData ? seatSummary.remainingTotal : null,
        capacity_seats: seatSummary.hasSeatData ? seatSummary.capacityTotal : null,
        instructors,
        final_exam: sampleFinal.length > 0 ? summarizeFinals(sampleFinal)[0] : null,
      };
    });

    return ok({
      total_matched: matched.length,
      returned: items.length,
      courses: items,
    });
  }

  if (name === 'get_course_sections') {
    const courseQuery = sanitizeString(args.course, 120);
    if (!courseQuery) return fail('يرجى تحديد رمز أو اسم المقرر في حقل course.');

    const course = resolveCourseByIdentifier(courseQuery);
    if (!course) {
      return fail(
        `لم يتم العثور على مقرر مطابق لـ "${courseQuery}". استخدم أداة list_courses للبحث عن الاسم أو الرمز الصحيح.`
      );
    }

    const instructorQuery = sanitizeString(args.instructor, 100);
    const onlyOpen = Boolean(args.only_open);

    const sections = course.sections
      .filter((sec) => {
        if (onlyOpen && sec.isClosed) return false;
        if (instructorQuery && !instructorMatches(sec.instructor, instructorQuery)) {
          return false;
        }
        return true;
      })
      .map(serializeSection);

    return ok({
      key: getCourseKey(course),
      code: course.code,
      title: course.title,
      total_returned: sections.length,
      sections,
    });
  }

  if (name === 'generate_schedules') {
    const requested = sanitizeStringArray(args.courses, 12, 120);
    if (requested.length === 0) {
      return fail('يرجى تمرير مقرر واحد على الأقل داخل courses.');
    }

    const notFound: string[] = [];
    const selectedMap = new Map<string, BankCourse>();
    for (const item of requested) {
      const found = resolveCourseByIdentifier(item);
      if (!found) {
        notFound.push(item);
      } else {
        selectedMap.set(getCourseKey(found), found);
      }
    }

    if (selectedMap.size === 0) {
      return fail(
        `تعذر العثور على أي مقرر مطابق للمدخلات: ${notFound.join(', ')}. استخدم list_courses للتأكد من رموز المقررات.`
      );
    }

    const rawOffDays = sanitizeStringArray(args.off_days, 7, 30);
    const offDays = Array.from(
      new Set(
        rawOffDays
          .map(parseDayCode)
          .filter((d): d is DayCode => d !== null && VALID_DAYS.includes(d))
      )
    );

    const minTime = parseTimeToMinutes(args.min_time, 420);
    const maxTime = Math.max(minTime + 30, parseTimeToMinutes(args.max_time, 1380));
    const excludeClosed = Boolean(args.exclude_closed);
    const preventSameDayExams =
      typeof args.prevent_same_day_exams === 'boolean'
        ? args.prevent_same_day_exams
        : true;
    const sortBy = parseSortBy(args.sort_by);
    const pinnedSet = new Set(sanitizeStringArray(args.pinned_crns, 15, 30));
    const excludedSet = new Set(sanitizeStringArray(args.excluded_crns, 40, 30));

    const preferredMap =
      args.preferred_instructors &&
      typeof args.preferred_instructors === 'object' &&
      !Array.isArray(args.preferred_instructors)
        ? (args.preferred_instructors as Record<string, unknown>)
        : {};

    const activeCourses: Course[] = Array.from(selectedMap.values()).map((bank) => {
      const pinned = bank.sections.find((s) => pinnedSet.has(s.crn))?.crn ?? null;
      const excluded = bank.sections
        .filter((s) => excludedSet.has(s.crn))
        .map((s) => s.crn);

      let preferredInstructor: string | null = null;
      for (const [k, v] of Object.entries(preferredMap)) {
        if (typeof v !== 'string' || !v.trim()) continue;
        const resolvedKey = resolveCourseByIdentifier(k);
        if (resolvedKey && getCourseKey(resolvedKey) === getCourseKey(bank)) {
          preferredInstructor = v.trim().slice(0, 100);
          break;
        }
      }

      return {
        ...bank,
        enabled: true,
        expanded: false,
        pinnedCrn: pinned,
        excludedCrns: excluded,
        preferredInstructor,
      };
    });

    const { schedules, truncated } = generateSchedules(activeCourses, {
      offDays,
      minTime,
      maxTime,
      sortBy,
      excludeClosed,
      preventSameDayExams,
      mergeIdenticalSections: true,
    });

    const limitRaw = typeof args.limit === 'number' ? Math.floor(args.limit) : 5;
    const limit = Math.max(1, Math.min(10, Number.isFinite(limitRaw) ? limitRaw : 5));

    const top = schedules.slice(0, limit).map((sched, index) => {
      const crns = sched.items.map((i) => i.section.crn);
      const openUrl = buildKhuttaDeepLink(baseUrl, crns, {
        offDays,
        minTime,
        maxTime,
        sortBy,
        excludeClosed,
        preventSameDayExams,
      });

      return {
        rank: index + 1,
        days_used: sched.daysUsed.map((d) => dayLabel(d)),
        days_count: sched.daysUsed.length,
        earliest_start: formatMinutes(sched.earliestStart),
        latest_end: formatMinutes(sched.latestEnd),
        total_gap_minutes: sched.totalGapMin,
        crns,
        khutta_url: openUrl,
        items: sched.items.map((item) => ({
          course_code: item.courseCode,
          course_title: item.courseTitle,
          crn: item.section.crn,
          instructor: item.section.instructor || 'غير محدد',
          is_closed: item.section.isClosed,
          status: item.section.status,
          meetings_text:
            item.section.meetings.length > 0
              ? formatCompactMeetings(item.section.meetings)
              : 'بدون وقت محاضرة محدد',
          alt_crns_same_time: item.altCrns ?? [],
          finals: summarizeFinals(item.section.finals),
        })),
      };
    });

    return ok({
      total_schedules_found: schedules.length,
      truncated,
      not_found_courses: notFound,
      applied_constraints: {
        off_days: offDays.map((d) => ({ code: d, label: dayLabel(d) })),
        min_time: formatMinutes(minTime),
        max_time: formatMinutes(maxTime),
        exclude_closed: excludeClosed,
        prevent_same_day_exams: preventSameDayExams,
        sort_by: sortBy,
      },
      schedules: top,
      hint:
        schedules.length === 0
          ? 'لا توجد جداول مطابقة لهذه القيود. جرّب إزالة يوم أوف أو توسيع نطاق الوقت أو السماح بالشعب المغلقة أو اختبارين في نفس اليوم.'
          : 'اعرض رابط khutta_url للطالب لفتح الجدول المقترح مباشرة داخل موقع خُطّة.',
    });
  }

  if (name === 'check_schedule_conflicts') {
    const crns = Array.from(new Set(sanitizeStringArray(args.crns, 15, 30)));
    if (crns.length === 0) {
      return fail('يرجى تمرير قائمة أرقام مرجعية (CRN).');
    }

    const preventSameDayExams =
      typeof args.prevent_same_day_exams === 'boolean'
        ? args.prevent_same_day_exams
        : true;

    const found: { course: BankCourse; section: Section }[] = [];
    const unknownCrns: string[] = [];

    for (const crn of crns) {
      const hit = findSectionByCrn(crn);
      if (hit) found.push(hit);
      else unknownCrns.push(crn);
    }

    const classConflicts: { a: string; b: string; reason: string }[] = [];
    const examConflicts: { a: string; b: string; reason: string }[] = [];
    const closedSections: { crn: string; course: string; status: string }[] = [];

    for (const entry of found) {
      if (entry.section.isClosed) {
        closedSections.push({
          crn: entry.section.crn,
          course: `${entry.course.code} - ${entry.course.title}`,
          status: entry.section.status || 'مغلقة',
        });
      }
    }

    for (let i = 0; i < found.length; i++) {
      for (let j = i + 1; j < found.length; j++) {
        const x = found[i];
        const y = found[j];
        const labelX = `${x.course.title} (${x.section.crn})`;
        const labelY = `${y.course.title} (${y.section.crn})`;

        if (getCourseKey(x.course) === getCourseKey(y.course)) {
          classConflicts.push({
            a: labelX,
            b: labelY,
            reason: 'شعبتان لنفس المقرر.',
          });
          continue;
        }
        if (meetingsConflict(x.section.meetings, y.section.meetings)) {
          classConflicts.push({
            a: labelX,
            b: labelY,
            reason: 'تعارض مباشر في وقت المحاضرات.',
          });
        }
        if (finalsConflict(x.section.finals, y.section.finals, preventSameDayExams)) {
          const overlapTime = finalsConflict(x.section.finals, y.section.finals, false);
          examConflicts.push({
            a: labelX,
            b: labelY,
            reason: overlapTime
              ? 'تعارض مباشر في وقت الاختبار النهائي.'
              : 'اختباران نهائيان في نفس اليوم.',
          });
        }
      }
    }

    const validCrns = found.map((f) => f.section.crn);
    return ok({
      is_valid:
        classConflicts.length === 0 &&
        examConflicts.length === 0 &&
        unknownCrns.length === 0,
      class_conflicts: classConflicts,
      exam_conflicts: examConflicts,
      closed_sections: closedSections,
      unknown_crns: unknownCrns,
      khutta_url: buildKhuttaDeepLink(baseUrl, validCrns, { preventSameDayExams }),
    });
  }

  if (name === 'build_khutta_link') {
    const crns = Array.from(new Set(sanitizeStringArray(args.crns, 15, 30)));
    if (crns.length === 0) {
      return fail('يرجى تمرير رقم مرجعي (CRN) واحد على الأقل.');
    }

    const offDays = Array.from(
      new Set(
        sanitizeStringArray(args.off_days, 7, 30)
          .map(parseDayCode)
          .filter((d): d is DayCode => d !== null && VALID_DAYS.includes(d))
      )
    );
    const minTime =
      args.min_time !== undefined ? parseTimeToMinutes(args.min_time, 420) : undefined;
    const maxTime =
      args.max_time !== undefined ? parseTimeToMinutes(args.max_time, 1380) : undefined;
    const sortBy = args.sort_by !== undefined ? parseSortBy(args.sort_by) : undefined;

    const matchedCrns: string[] = [];
    const unknownCrns: string[] = [];
    for (const crn of crns) {
      if (findSectionByCrn(crn)) matchedCrns.push(crn);
      else unknownCrns.push(crn);
    }

    return ok({
      matched_count: matchedCrns.length,
      unknown_crns: unknownCrns,
      khutta_url: buildKhuttaDeepLink(baseUrl, matchedCrns, {
        offDays,
        minTime,
        maxTime,
        sortBy,
      }),
    });
  }

  return fail(`الأداة غير معروفة: ${name}`);
}

interface JsonRpcRequest {
  jsonrpc?: string;
  id?: string | number | null;
  method?: string;
  params?: Record<string, unknown>;
}

function handleSingleJsonRpc(
  msg: unknown,
  baseUrl: string
): Record<string, unknown> | null {
  if (!msg || typeof msg !== 'object' || Array.isArray(msg)) {
    return {
      jsonrpc: '2.0',
      id: null,
      error: { code: -32600, message: 'Invalid Request' },
    };
  }

  const req = msg as JsonRpcRequest;
  const hasId = Object.prototype.hasOwnProperty.call(req, 'id') && req.id !== undefined;
  const id = hasId ? req.id : null;

  if (req.jsonrpc !== '2.0' || typeof req.method !== 'string') {
    return {
      jsonrpc: '2.0',
      id,
      error: { code: -32600, message: 'Invalid JSON-RPC 2.0 request' },
    };
  }

  // Notifications have no id -> no response body expected
  if (!hasId || req.method.startsWith('notifications/')) {
    return null;
  }

  const params =
    req.params && typeof req.params === 'object' && !Array.isArray(req.params)
      ? req.params
      : {};

  switch (req.method) {
    case 'initialize': {
      const requestedVersion =
        typeof params.protocolVersion === 'string' ? params.protocolVersion : '';
      const protocolVersion = SUPPORTED_PROTOCOL_VERSIONS.includes(requestedVersion)
        ? requestedVersion
        : DEFAULT_PROTOCOL_VERSION;

      return {
        jsonrpc: '2.0',
        id,
        result: {
          protocolVersion,
          capabilities: {
            tools: {
              listChanged: false,
            },
          },
          serverInfo: {
            name: 'khutta-sharia-scheduler',
            title: 'خُطّة — منظم الجداول لطلاب كلية الشريعة',
            version: '1.0.0',
          },
          instructions:
            'موصل منصة «خُطّة» لتنظيم جداول طلاب كلية الشريعة. استخدم list_courses للبحث عن المقررات، وget_course_sections لعرض الشعب والاختبارات النهائية، وgenerate_schedules لبناء أفضل جدول بدون تعارض. عند عرض أي جدول مقترح للطالب، أرفق دائماً رابط khutta_url ليتمكن من فتح الجدول مرسوماً داخل خُطّة مباشرة.',
        },
      };
    }

    case 'ping':
      return { jsonrpc: '2.0', id, result: {} };

    case 'tools/list':
      return {
        jsonrpc: '2.0',
        id,
        result: {
          tools: MCP_TOOLS,
        },
      };

    case 'tools/call': {
      const toolName = typeof params.name === 'string' ? params.name : '';
      if (!toolName) {
        return {
          jsonrpc: '2.0',
          id,
          error: { code: -32602, message: 'Missing tool name' },
        };
      }
      const toolArgs =
        params.arguments &&
        typeof params.arguments === 'object' &&
        !Array.isArray(params.arguments)
          ? (params.arguments as Record<string, unknown>)
          : {};

      const exists = MCP_TOOLS.some((t) => t.name === toolName);
      if (!exists) {
        return {
          jsonrpc: '2.0',
          id,
          error: { code: -32602, message: `Unknown tool: ${toolName}` },
        };
      }

      const result = executeTool(toolName, toolArgs, baseUrl);
      return {
        jsonrpc: '2.0',
        id,
        result,
      };
    }

    default:
      return {
        jsonrpc: '2.0',
        id,
        error: { code: -32601, message: `Method not found: ${req.method}` },
      };
  }
}

function setMcpCorsHeaders(res: Response) {
  // Public unauthenticated read-only MCP endpoint; required by remote AI connectors
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'Content-Type, Accept, Mcp-Session-Id, MCP-Protocol-Version, Authorization'
  );
  res.setHeader('Access-Control-Expose-Headers', 'Mcp-Session-Id');
}

export function registerMcpRoutes(app: Express): void {
  app.options('/mcp', (_req: Request, res: Response) => {
    setMcpCorsHeaders(res);
    return res.status(204).end();
  });

  app.get('/mcp', (req: Request, res: Response) => {
    setMcpCorsHeaders(res);
    const accept = String(req.headers.accept || '');
    if (accept.includes('text/event-stream')) {
      res.setHeader('Allow', 'POST, OPTIONS');
      return res.status(405).json({
        error: 'This stateless MCP server handles Streamable HTTP requests via POST /mcp.',
      });
    }
    return res.status(200).json({
      name: 'khutta-sharia-scheduler',
      title: 'خُطّة — منظم الجداول لطلاب كلية الشريعة',
      protocol: 'MCP Streamable HTTP (stateless)',
      endpoint: `${resolvePublicBaseUrl(req)}/mcp`,
      courses_count: DEFAULT_COURSE_BANK.length,
      tools: MCP_TOOLS.map((t) => ({ name: t.name, title: t.title })),
      auth: 'none (public read-only)',
    });
  });

  app.delete('/mcp', (_req: Request, res: Response) => {
    setMcpCorsHeaders(res);
    res.setHeader('Allow', 'POST, OPTIONS');
    return res.status(405).end();
  });

  app.post('/mcp', (req: Request, res: Response) => {
    setMcpCorsHeaders(res);

    const ip = getClientIp(req);
    if (isMcpRateLimited(ip)) {
      return res.status(429).json({
        jsonrpc: '2.0',
        id: null,
        error: {
          code: -32000,
          message: 'تم تجاوز الحد المؤقت للطلبات. يرجى المحاولة بعد دقيقة.',
        },
      });
    }

    const baseUrl = resolvePublicBaseUrl(req);
    const body = req.body;

    if (Array.isArray(body)) {
      if (body.length === 0 || body.length > 20) {
        return res.status(400).json({
          jsonrpc: '2.0',
          id: null,
          error: { code: -32600, message: 'Invalid batch request size' },
        });
      }
      const responses = body
        .map((item) => handleSingleJsonRpc(item, baseUrl))
        .filter((r): r is Record<string, unknown> => r !== null);
      if (responses.length === 0) {
        return res.status(202).end();
      }
      return res.status(200).json(responses);
    }

    const response = handleSingleJsonRpc(body, baseUrl);
    if (response === null) {
      return res.status(202).end();
    }
    return res.status(200).json(response);
  });
}
