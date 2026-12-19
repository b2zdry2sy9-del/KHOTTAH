export async function parseJsonResponse<T>(
  res: Response,
  fallbackErrorMsg: string
): Promise<T> {
  const rawText = await res.text();
  const trimmed = rawText.trim();

  if (trimmed) {
    try {
      const parsed = JSON.parse(trimmed) as T & { error?: string };
      if (!res.ok) {
        throw new Error(
          (parsed && typeof parsed === 'object' && typeof parsed.error === 'string' && parsed.error) ||
            `${fallbackErrorMsg} (رمز الحالة: ${res.status})`
        );
      }
      return parsed;
    } catch (err) {
      // Re-throw if we already constructed an Error from parsed.error / !res.ok
      if (err instanceof Error && !res.ok && !(err instanceof SyntaxError)) {
        throw err;
      }
      if (err instanceof Error && res.ok && !(err instanceof SyntaxError)) {
        throw err;
      }
      // Non-JSON payload (e.g. HTML error page from proxy or gateway)
    }
  }

  if (res.status === 413) {
    throw new Error(
      'حجم الملف أو البيانات المرسلة كبير جداً على الخادم. يرجى تصغير الملف والمحاولة مجدداً.'
    );
  }
  if (res.status === 502 || res.status === 503 || res.status === 504) {
    throw new Error(
      'الخادم يعيد التشغيل أو انتهت مهلة الاتصال مؤقتاً. يرجى الانتظار بضع ثوانٍ ثم المحاولة مجدداً.'
    );
  }
  if (res.status === 401) {
    throw new Error(
      'انتهت جلسة وضع المالك أو الرمز غير مصرح به. يرجى إعادة فتح وضع المالك.'
    );
  }
  if (res.status === 404) {
    throw new Error(
      'مسار الخدمة غير متوفر على الخادم حالياً. إذا كنت تفتح رابط النشر، تأكد من إعادة نشر آخر نسخة.'
    );
  }

  throw new Error(
    `${fallbackErrorMsg} (استجابة فارغة أو غير صالحة من الخادم${res.status ? ` - ${res.status}` : ''})`
  );
}
