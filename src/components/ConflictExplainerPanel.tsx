import React, { useState, useEffect } from 'react';
import { AlertTriangle, Sparkles, Loader2, Wrench, Check } from 'lucide-react';
import type {
  ConflictExplanationResult,
  ConflictSuggestion,
  Course,
} from '../types/schedule';
import { getCourseKey } from '../utils/scheduleEngine';

interface ConflictExplainerPanelProps {
  courses: Course[];
  constraints: {
    offDays: string[];
    minTime: string;
    maxTime: string;
    excludeClosed: boolean;
    preventSameDayExams: boolean;
  };
  isOwnerMode?: boolean;
  ownerToken?: string | null;
  onApplySuggestion: (suggestion: ConflictSuggestion) => void;
}

export const ConflictExplainerPanel: React.FC<ConflictExplainerPanelProps> = ({
  courses,
  constraints,
  isOwnerMode = false,
  ownerToken = null,
  onApplySuggestion,
}) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<ConflictExplanationResult | null>(null);

  // Reset analysis whenever courses or constraints change
  useEffect(() => {
    setAnalysis(null);
    setError(null);
  }, [courses, constraints]);

  const localQuickSuggestions: ConflictSuggestion[] = React.useMemo(() => {
    const list: ConflictSuggestion[] = [];
    if (constraints.excludeClosed) {
      list.push({
        label: 'تضمين الشعب المغلقة مؤقتاً',
        description: 'إظهار الشعب الممتلئة قد يفتح لك خيارات وجداول متوافقة.',
        actionType: 'include_closed',
        actionValue: 'false',
      });
    }
    if (constraints.offDays.length > 0) {
      const firstOff = constraints.offDays[0];
      list.push({
        label: 'تقليص أيام الإجازة (الأوف)',
        description: 'إزالة أحد أيام الأوف المحددة يمنح المخطط مرونة أكبر.',
        actionType: 'remove_off_day',
        actionValue: firstOff,
      });
    }
    if (constraints.minTime !== '420' || constraints.maxTime !== '1320') {
      list.push({
        label: 'توسيع نطاق أوقات الدوام (7 ص – 10 م)',
        description: 'تضييق وقت الدوام قد يستبعد جميع شعب بعض المقررات.',
        actionType: 'widen_time',
        actionValue: '420,1320',
      });
    }
    if (constraints.preventSameDayExams) {
      list.push({
        label: 'السماح باختبارين نهائيين في نفس اليوم',
        description: 'تحقق من وجود تعارض تاريخ اختبار نهائي بين مقررين.',
        actionType: 'allow_same_day_exams',
        actionValue: 'false',
      });
    }
    const pinnedCourse = courses.find((c) => c.enabled && c.pinnedCrn);
    if (pinnedCourse) {
      list.push({
        label: `إلغاء تثبيت شعبة ${pinnedCourse.title}`,
        description: `الشعبة المثبتة (${pinnedCourse.pinnedCrn}) قد تتعارض مع بقية المواد.`,
        actionType: 'unpin_section',
        actionValue: getCourseKey(pinnedCourse),
      });
    }
    const instructorLockedCourse = courses.find(
      (c) => c.enabled && Boolean(c.preferredInstructor)
    );
    if (instructorLockedCourse) {
      list.push({
        label: `إلغاء حصر محاضر ${instructorLockedCourse.title}`,
        description: `المحاضر المحدد (${instructorLockedCourse.preferredInstructor}) قد لا تتوافق شعبه مع بقية المواد.`,
        actionType: 'clear_instructor',
        actionValue: getCourseKey(instructorLockedCourse),
      });
    }
    const excludedCourse = courses.find(
      (c) => c.enabled && c.excludedCrns.length > 0
    );
    if (excludedCourse) {
      list.push({
        label: `استعادة الشعب المستبعدة في ${excludedCourse.title}`,
        description: `تم استبعاد ${excludedCourse.excludedCrns.length} شعبة يدوياً؛ إعادتها قد تفتح جداول متوافقة.`,
        actionType: 'clear_excluded_crns',
        actionValue: getCourseKey(excludedCourse),
      });
    }
    return list;
  }, [constraints, courses]);

  const handleAnalyze = async () => {
    if (!__ENABLE_OWNER_TOOLS__ || loading || !isOwnerMode || !ownerToken) return;
    setLoading(true);
    setError(null);

    try {
      const { parseJsonResponse } = await import('../utils/apiClient');
      const enabledCourses = courses
        .filter((c) => c.enabled)
        .map((c) => ({
          code: c.code,
          title: c.title,
          pinnedCrn: c.pinnedCrn,
          excludedCrns: c.excludedCrns,
          sections: c.sections.map((s) => ({
            crn: s.crn,
            isClosed: s.isClosed,
            meetings: s.meetings,
            finals: s.finals,
          })),
        }));

      const res = await fetch('/api/ai/explain-conflict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${ownerToken}`,
        },
        body: JSON.stringify({
          courses: enabledCourses,
          constraints,
        }),
      });

      const data = await parseJsonResponse<ConflictExplanationResult>(
        res,
        'تعذر تحليل التعارض.'
      );
      setAnalysis(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'حدث خطأ أثناء تحليل سبب التعارض.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-xl border border-amber-200 dark:border-amber-900/60 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-6">
      <div className="max-w-2xl mx-auto text-center space-y-4">
        <div className="w-12 h-12 rounded-xl bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800/60 text-amber-600 dark:text-amber-400 flex items-center justify-center mx-auto">
          <AlertTriangle className="w-6 h-6" aria-hidden="true" />
        </div>

        <div className="space-y-1.5">
          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            لا توجد جداول متوافقة (0 نتيجة)
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            تعذر إيجاد توليفة تجمع المقررات المفعّلة دون تعارض في أوقات المحاضرات أو
            الاختبارات النهائية أو القيود المحددة.
          </p>
        </div>

        {__ENABLE_OWNER_TOOLS__ && isOwnerMode && (
          <div className="pt-1">
            <button
              type="button"
              onClick={() => void handleAnalyze()}
              disabled={loading}
              className="h-11 px-5 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 dark:disabled:bg-slate-800 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>جاري فحص التعارضات والشعب...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                  <span>اكتشف سبب التعارض واقترح الحل بالذكاء الاصطناعي</span>
                </>
              )}
            </button>
          </div>
        )}

        {error && (
          <div className="rounded-lg border border-rose-200 dark:border-rose-800/70 bg-rose-50 dark:bg-rose-950/40 p-3 text-sm text-rose-800 dark:text-rose-200 text-right">
            {error}
          </div>
        )}
      </div>

      {!analysis && localQuickSuggestions.length > 0 && (
        <div className="pt-5 border-t border-slate-200 dark:border-slate-800 space-y-2.5 text-right">
          <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
            <Wrench className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>خيارات سريعة لفك التعارض</span>
          </h4>
          <div className="space-y-2">
            {localQuickSuggestions.map((sug, idx) => (
              <div
                key={idx}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3.5"
              >
                <div className="space-y-0.5">
                  <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {sug.label}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    {sug.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onApplySuggestion(sug)}
                  className="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>تطبيق</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {analysis && (
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-800 space-y-5 text-right">
          <div className="rounded-lg border border-indigo-200 dark:border-indigo-900/60 bg-indigo-50/60 dark:bg-indigo-950/30 p-4">
            <p className="text-sm font-semibold text-indigo-950 dark:text-indigo-200 leading-relaxed">
              {analysis.summary}
            </p>
          </div>

          {analysis.causes && analysis.causes.length > 0 && (
            <div className="space-y-2.5">
              <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                أسباب التعارض المكتشفة
              </h4>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {analysis.causes.map((cause, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3.5 space-y-1.5"
                  >
                    <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {cause.title}
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {cause.detail}
                    </p>
                    {cause.involvedCourses && cause.involvedCourses.length > 0 && (
                      <div className="text-xs text-slate-500 dark:text-slate-400 pt-1">
                        المقررات المعنية: {cause.involvedCourses.join(' · ')}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {analysis.suggestions && analysis.suggestions.length > 0 && (
            <div className="space-y-2.5">
              <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                <Wrench className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>الحلول العملية المقترحة</span>
              </h4>
              <div className="space-y-2">
                {analysis.suggestions.map((sug, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3.5"
                  >
                    <div className="space-y-0.5">
                      <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {sug.label}
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        {sug.description}
                      </p>
                    </div>
                    {sug.actionType && sug.actionType !== 'info' && (
                      <button
                        type="button"
                        onClick={() => onApplySuggestion(sug)}
                        className="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>تطبيق هذا الحل</span>
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
