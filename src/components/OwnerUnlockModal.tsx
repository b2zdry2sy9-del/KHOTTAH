import React, { useEffect, useState } from 'react';
import { KeyRound, Loader2, Lock, ShieldCheck, X } from 'lucide-react';
import { parseJsonResponse } from '../utils/apiClient';

interface OwnerUnlockModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUnlocked: (token: string) => void;
}

export const OwnerUnlockModal: React.FC<OwnerUnlockModalProps> = ({
  isOpen,
  onClose,
  onUnlocked,
}) => {
  const [checking, setChecking] = useState(false);
  const [needsSetup, setNeedsSetup] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [confirmPasscode, setConfirmPasscode] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    let active = true;
    setError(null);
    setPasscode('');
    setConfirmPasscode('');
    setChecking(true);

    fetch('/api/owner/status')
      .then((res) =>
        parseJsonResponse<{ needsSetup?: boolean }>(
          res,
          'تعذر التحقق من حالة الخادم.'
        )
      )
      .then((data) => {
        if (!active) return;
        setNeedsSetup(Boolean(data.needsSetup));
      })
      .catch((err) => {
        if (!active) return;
        setError(
          err instanceof Error ? err.message : 'تعذر التحقق من حالة الخادم.'
        );
      })
      .finally(() => {
        if (active) setChecking(false);
      });

    return () => {
      active = false;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    const trimmed = passcode.trim();
    if (!trimmed) {
      setError('يرجى إدخال الرمز السري.');
      return;
    }

    if (needsSetup) {
      if (trimmed.length < 4) {
        setError('يرجى اختيار رمز سري لا يقل عن 4 أحرف أو أرقام.');
        return;
      }
      if (trimmed !== confirmPasscode.trim()) {
        setError('الرمزان غير متطابقين.');
        return;
      }
    }

    setSubmitting(true);
    setError(null);

    try {
      const endpoint = needsSetup ? '/api/owner/claim' : '/api/owner/unlock';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode: trimmed }),
      });

      const data = await parseJsonResponse<{ token?: string; error?: string }>(
        res,
        'تعذر التحقق من الرمز السري.'
      );
      if (!data.token) {
        throw new Error(data.error || 'تعذر التحقق من الرمز السري.');
      }

      onUnlocked(data.token);
      setPasscode('');
      setConfirmPasscode('');
      onClose();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'تعذر التحقق من الرمز السري.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="owner-unlock-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-9 h-9 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
              {needsSetup ? (
                <ShieldCheck className="w-4.5 h-4.5" />
              ) : (
                <KeyRound className="w-4.5 h-4.5" />
              )}
            </span>
            <div className="min-w-0">
              <h2
                id="owner-unlock-title"
                className="text-sm font-extrabold text-slate-900 dark:text-white truncate"
              >
                {needsSetup ? 'تعيين رمز وضع المالك لأول مرة' : 'فتح وضع المالك'}
              </h2>
              <p className="text-[11.5px] text-slate-500 dark:text-slate-400 truncate">
                {needsSetup
                  ? 'فعّل أدوات الذكاء الاصطناعي والاستيراد الخاصة بك'
                  : 'أدخل الرمز السري لإظهار أدواتك الخاصة'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={(e) => void handleSubmit(e)} className="p-5 space-y-4">
          {checking ? (
            <div className="py-6 flex items-center justify-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>جاري التحقق...</span>
            </div>
          ) : (
            <>
              {needsSetup && (
                <div className="rounded-lg border border-amber-200 dark:border-amber-800/60 bg-amber-50/70 dark:bg-amber-950/30 p-3 text-xs text-amber-900 dark:text-amber-200 leading-relaxed">
                  لم يُضبط رمز دائم في إعدادات الخادم بعد. يمكنك تعيين رمز مبدئي
                  الآن للجلسة الحالية، ويُفضّل تثبيت{' '}
                  <span className="font-mono font-semibold">OWNER_ACCESS_CODE</span>{' '}
                  في إعدادات Secrets قبل النشر.
                </div>
              )}

              <div className="space-y-1.5">
                <label
                  htmlFor="owner-passcode-input"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  {needsSetup ? 'الرمز السري الجديد' : 'الرمز السري'}
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="owner-passcode-input"
                    type="password"
                    autoFocus
                    value={passcode}
                    onChange={(e) => setPasscode(e.target.value)}
                    disabled={submitting}
                    placeholder={needsSetup ? '4 أحرف أو أرقام على الأقل' : 'أدخل الرمز السري'}
                    className="w-full h-10 pr-9 pl-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
                  />
                </div>
              </div>

              {needsSetup && (
                <div className="space-y-1.5">
                  <label
                    htmlFor="owner-passcode-confirm"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    تأكيد الرمز السري
                  </label>
                  <input
                    id="owner-passcode-confirm"
                    type="password"
                    value={confirmPasscode}
                    onChange={(e) => setConfirmPasscode(e.target.value)}
                    disabled={submitting}
                    placeholder="أعد كتابة الرمز السري"
                    className="w-full h-10 px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
                  />
                </div>
              )}

              {error && (
                <div className="rounded-lg border border-rose-200 dark:border-rose-800/70 bg-rose-50 dark:bg-rose-950/40 px-3 py-2 text-xs text-rose-800 dark:text-rose-200">
                  {error}
                </div>
              )}

              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={onClose}
                  className="h-9 px-3.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  disabled={submitting || !passcode.trim()}
                  className="h-9 px-4 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 dark:disabled:bg-slate-800 text-white text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer disabled:cursor-not-allowed"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>جاري التحقق...</span>
                    </>
                  ) : (
                    <span>{needsSetup ? 'حفظ وفتح الوضع' : 'فتح وضع المالك'}</span>
                  )}
                </button>
              </div>
            </>
          )}
        </form>
      </div>
    </div>
  );
};
