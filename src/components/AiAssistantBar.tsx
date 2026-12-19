import React, { useState } from 'react';
import { Sparkles, Loader2, X, CheckCircle2, AlertCircle } from 'lucide-react';
import type { AIPreferencesResult, SortBy } from '../types/schedule';

export interface AiCourseContextItem {
  key: string;
  code: string;
  title: string;
  inSidebar: boolean;
  enabled: boolean;
  preferredInstructor?: string | null;
  instructors: string[];
}

interface AiAssistantBarProps {
  currentState: {
    offDays: string[];
    minTime: string;
    maxTime: string;
    sortBy: SortBy;
    excludeClosed: boolean;
    preventSameDayExams: boolean;
  };
  coursesContext: AiCourseContextItem[];
  ownerToken: string | null;
  onApplyPreferences: (
    result: AIPreferencesResult
  ) => { note?: string; warning?: string } | void;
}

const EXAMPLE_PROMPTS = [
  'أبي د. محمد النفيسة في فقه الأسرة 1 وركب الباقي عليه',
  'أبي الخميس أوف ودوامي يبدأ بعد 9 وأخلص بدري',
  'أقل أيام دوام ممكنة وبدون فراغات بين المحاضرات',
  'فعّل الشعب المغلقة وعادي اختبارين بنفس اليوم',
];

export const AiAssistantBar: React.FC<AiAssistantBarProps> = ({
  currentState,
  coursesContext,
  ownerToken,
  onApplyPreferences,
}) => {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [showExamples, setShowExamples] = useState(true);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'warning' | 'error';
    message: string;
  } | null>(null);

  const handleSubmit = async (customPrompt?: string) => {
    const query = (customPrompt ?? prompt).trim();
    if (!query || loading) return;

    if (customPrompt) {
      setPrompt(customPrompt);
    }

    setLoading(true);
    setFeedback(null);

    try {
      const res = await fetch('/api/ai/parse-preferences', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(ownerToken ? { Authorization: `Bearer ${ownerToken}` } : {}),
        },
        body: JSON.stringify({
          prompt: query,
          currentState,
          coursesContext,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'تعذر تحليل الطلب حالياً.');
      }

      const result = data as AIPreferencesResult;
      const outcome = onApplyPreferences(result);
      const baseMsg =
        result.explanation ||
        'تم تحديث قيود الجدول وتوليد النتائج بناءً على طلبك.';

      if (outcome && outcome.warning) {
        setFeedback({
          type: 'warning',
          message: outcome.note
            ? `${baseMsg} (${outcome.note}) — ${outcome.warning}`
            : `${baseMsg} — ${outcome.warning}`,
        });
      } else {
        setFeedback({
          type: 'success',
          message:
            outcome && outcome.note ? `${baseMsg} (${outcome.note})` : baseMsg,
        });
      }
    } catch (err) {
      setFeedback({
        type: 'error',
        message:
          err instanceof Error
            ? err.message
            : 'حدث خطأ أثناء الاتصال بالمساعد الذكي.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      aria-label="المساعد الذكي للجدول"
      className="no-print rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 sm:p-4"
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void handleSubmit();
        }}
        className="flex flex-col gap-2.5"
      >
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
          <div className="relative flex-1">
            <Sparkles
              className="w-4 h-4 text-indigo-600 dark:text-indigo-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              disabled={loading}
              placeholder="اكتب رغبتك (مثلاً: أبي د. محمد النفيسة في فقه الأسرة 1 والخميس أوف وركب الباقي عليه)..."
              className="w-full h-10 sm:h-11 pr-10 pl-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs sm:text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 transition-colors"
            />
          </div>
          <button
            type="submit"
            disabled={loading || !prompt.trim()}
            className="h-10 sm:h-11 px-4 sm:px-5 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 dark:disabled:bg-slate-800 disabled:text-slate-500 text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                <span>جاري الضبط...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                <span>ضبط الجدول</span>
              </>
            )}
          </button>
        </div>

        <div className="flex items-center justify-between gap-2 text-[11px] sm:text-xs">
          {showExamples ? (
            <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 min-w-0">
              <span className="text-slate-500 dark:text-slate-400 shrink-0">
                أمثلة:
              </span>
              {EXAMPLE_PROMPTS.map((sample) => (
                <button
                  key={sample}
                  type="button"
                  disabled={loading}
                  onClick={() => void handleSubmit(sample)}
                  className="px-2.5 py-1 rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {sample}
                </button>
              ))}
            </div>
          ) : (
            <span className="text-slate-400 dark:text-slate-500">
              المساعد الذكي جاهز لتحليل قيودك واختيار المحاضرين باللهجة العامية
            </span>
          )}
          <button
            type="button"
            onClick={() => setShowExamples((v) => !v)}
            className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {showExamples ? 'إخفاء' : 'عرض أمثلة'}
          </button>
        </div>

        {feedback && (
          <div
            role="status"
            className={`flex items-start justify-between gap-3 rounded-lg border p-3 text-sm ${
              feedback.type === 'success'
                ? 'border-emerald-200 dark:border-emerald-800/70 bg-emerald-50/80 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200'
                : feedback.type === 'warning'
                ? 'border-amber-200 dark:border-amber-800/70 bg-amber-50/80 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200'
                : 'border-rose-200 dark:border-rose-800/70 bg-rose-50/80 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200'
            }`}
          >
            <div className="flex items-start gap-2">
              {feedback.type === 'success' ? (
                <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
              ) : feedback.type === 'warning' ? (
                <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-amber-600 dark:text-amber-400" />
              ) : (
                <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-rose-600 dark:text-rose-400" />
              )}
              <span>{feedback.message}</span>
            </div>
            <button
              type="button"
              onClick={() => setFeedback(null)}
              aria-label="إغلاق الرسالة"
              className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 shrink-0 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}
      </form>
    </section>
  );
};
