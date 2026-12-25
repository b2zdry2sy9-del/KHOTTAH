import React, { useEffect, useMemo, useState } from 'react';
import {
  X,
  Copy,
  Check,
  Sparkles,
  Link2,
  ClipboardPaste,
  ArrowLeft,
  ShieldCheck,
  BookOpen,
  CalendarCheck2,
  Search,
  AlertCircle,
} from 'lucide-react';
import type { BankCourse, Course, DayCode, SortBy } from '../types/schedule';
import {
  dayLabel,
  formatCompactMeetings,
  formatMinutes,
  getCourseKey,
} from '../utils/scheduleEngine';

interface AiConnectModalProps {
  isOpen: boolean;
  onClose: () => void;
  courseBank: BankCourse[];
  activeCourses: Course[];
  offDays: DayCode[];
  minTime: string;
  maxTime: string;
  sortBy: SortBy;
  excludeClosed: boolean;
  preventSameDayExams: boolean;
  onApplyCrns: (crns: string[]) => { matchedCount: number; unknownCrns: string[] };
}

type ModalTab = 'connect' | 'share';

const SORT_LABELS: Record<SortBy, string> = {
  early: 'ينتهي مبكراً',
  late: 'يبدأ متأخراً',
  compact: 'أقل فراغات',
  days: 'أقل أيام دوام',
};

export const AiConnectModal: React.FC<AiConnectModalProps> = ({
  isOpen,
  onClose,
  courseBank,
  activeCourses,
  offDays,
  minTime,
  maxTime,
  sortBy,
  excludeClosed,
  preventSameDayExams,
  onApplyCrns,
}) => {
  const [tab, setTab] = useState<ModalTab>('connect');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [crnInput, setCrnInput] = useState('');
  const [applyFeedback, setApplyFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const mcpUrl = useMemo(() => {
    if (typeof window === 'undefined') return '';
    return `${window.location.origin}/mcp`;
  }, []);

  const enabledCourses = useMemo(
    () => activeCourses.filter((c) => c.enabled),
    [activeCourses]
  );

  const starterMcpPrompt = useMemo(() => {
    if (enabledCourses.length > 0) {
      const names = enabledCourses.map((c) => `${c.title} (${c.code})`).join('، ');
      return `استخدم موصل خُطّة لترتيب جدول دراسي بدون تعارض للمقررات التالية: ${names}. اعطني أفضل 3 خيارات مع رابط فتح كل جدول في خُطّة.`;
    }
    return 'استخدم موصل خُطّة لعرض المقررات المتاحة، ثم ساعدني في بناء جدول بدون تعارض بأقل أيام دوام وأعطني رابط فتحه في خُطّة.';
  }, [enabledCourses]);

  const fullCopyPrompt = useMemo(() => {
    const lines: string[] = [];
    lines.push('أنت مستشار أكاديمي متخصص في تنظيم جداول كلية الشريعة.');
    lines.push('أرجو اختيار أفضل توليفة شعب بدون أي تعارض في أوقات المحاضرات أو الاختبارات النهائية.');
    lines.push('');
    lines.push('القيود المطلوبة:');
    lines.push(
      `- أيام الإجازة: ${offDays.length > 0 ? offDays.map((d) => dayLabel(d)).join('، ') : 'لا يوجد'}`
    );
    lines.push(
      `- نطاق الوقت: من ${formatMinutes(Number(minTime) || 420)} إلى ${formatMinutes(Number(maxTime) || 1380)}`
    );
    lines.push(`- الترتيب المفضل: ${SORT_LABELS[sortBy]}`);
    lines.push(`- الشعب المغلقة: ${excludeClosed ? 'استبعاد المغلقة' : 'مسموح بها'}`);
    lines.push(
      `- الاختبارات النهائية: ${preventSameDayExams ? 'منع اختبارين في نفس اليوم' : 'مسموح بنفس اليوم'}`
    );
    lines.push('');

    const sourceCourses =
      enabledCourses.length > 0 ? enabledCourses : courseBank.slice(0, 6);

    lines.push(
      enabledCourses.length > 0
        ? `المقررات المطلوبة (${enabledCourses.length}):`
        : 'ملاحظة: لم أحدد مقررات بعد، هذه عينة من دليل المقررات (يمكنك إخباري بالمواد التي أريدها):'
    );

    for (const course of sourceCourses) {
      const pref =
        'preferredInstructor' in course && course.preferredInstructor
          ? ` — الدكتور المفضل: ${course.preferredInstructor}`
          : '';
      lines.push('');
      lines.push(`• ${course.title} (${course.code})${pref}`);

      const filteredSections = course.sections
        .filter((sec) => !(excludeClosed && sec.isClosed))
        .slice(0, 12);

      if (filteredSections.length === 0) {
        lines.push('  (لا توجد شعب مطابقة للفلتر الحالي)');
        continue;
      }

      for (const sec of filteredSections) {
        const meet =
          sec.meetings.length > 0
            ? formatCompactMeetings(sec.meetings)
            : 'بدون وقت محاضرة محدد';
        const fin =
          sec.finals.length > 0
            ? `نهائي: ${sec.finals.map((f) => `${f.date || f.day} ${formatMinutes(f.startMin)}`).join('، ')}`
            : 'بدون نهائي محدد';
        const statusTag = sec.isClosed ? 'مغلقة' : 'مفتوحة';
        lines.push(
          `  - شعبة ${sec.crn} | ${sec.instructor || 'غير محدد'} | ${statusTag} | ${meet} | ${fin}`
        );
      }

      if (course.sections.length > filteredSections.length) {
        lines.push(`  (توجد ${course.sections.length - filteredSections.length} شعب أخرى في الموقع)`);
      }
    }

    lines.push('');
    lines.push(
      'المطلوب في إجابتك: اقترح أفضل جدول أو جدولين، واكتب في نهاية الرد سطراً يحتوي فقط على الأرقام المرجعية للشعب مفصولة بفاصلة مثل: 10125, 10491, 23322 حتى ألصقها في منصة خُطّة.'
    );
    return lines.join('\n');
  }, [
    courseBank,
    enabledCourses,
    excludeClosed,
    maxTime,
    minTime,
    offDays,
    preventSameDayExams,
    sortBy,
  ]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) {
      setApplyFeedback(null);
      setCopiedKey(null);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 2000);
    } catch {
      setApplyFeedback({
        type: 'error',
        message: 'تعذر النسخ التلقائي. يمكنك تحديد النص ونسخه يدوياً.',
      });
    }
  };

  const handleApplyCrnText = () => {
    setApplyFeedback(null);
    const parsed = Array.from(
      new Set(
        crnInput
          .split(/[\s,،;|]+/)
          .map((s) => s.trim())
          .filter((s) => /^[a-zA-Z0-9_-]{2,20}$/.test(s))
      )
    );

    if (parsed.length === 0) {
      setApplyFeedback({
        type: 'error',
        message: 'يرجى لصق أرقام مرجعية صحيحة مفصولة بفاصلة أو مسافة.',
      });
      return;
    }

    const result = onApplyCrns(parsed);
    if (result.matchedCount === 0) {
      setApplyFeedback({
        type: 'error',
        message: 'لم يتم العثور على شعب مطابقة في دليل المقررات الحالي.',
      });
      return;
    }

    const extra =
      result.unknownCrns.length > 0
        ? ` — لم يُعثر على: ${result.unknownCrns.slice(0, 4).join('، ')}`
        : '';

    setApplyFeedback({
      type: 'success',
      message: `تم فتح الجدول وتثبيت ${result.matchedCount} شعب بنجاح${extra}.`,
    });
    setCrnInput('');
    setTimeout(() => {
      onClose();
    }, 900);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-950/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ai-connect-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-3xl max-h-[90vh] flex flex-col rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 px-5 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50">
          <div className="flex items-start gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-teal-700 text-white flex items-center justify-center shrink-0 shadow-xs">
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h2
                id="ai-connect-modal-title"
                className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white"
              >
                ربط الذكاء الاصطناعي بحسابك
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed">
                اربط منصة خُطّة بتطبيق كلود أو شات جي بي تي الخاص بك ليضبط جدولك مباشرة باستخدام اشتراكك، بدون تسجيل دخول.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق النافذة"
            className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="px-4 sm:px-5 pt-3.5 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
          <div className="grid grid-cols-2 sm:inline-flex w-full sm:w-auto p-1 rounded-xl bg-slate-100 dark:bg-slate-800/80 gap-1 mb-3">
            <button
              type="button"
              onClick={() => setTab('connect')}
              className={`min-h-9 px-2 sm:px-3.5 py-1.5 rounded-lg text-[11px] sm:text-xs font-bold inline-flex items-center justify-center gap-1.5 text-center leading-tight sm:whitespace-nowrap transition-all cursor-pointer ${
                tab === 'connect'
                  ? 'bg-white dark:bg-slate-900 text-teal-800 dark:text-teal-300 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              <Link2 className="w-3.5 h-3.5 shrink-0" />
              <span>ربط كلود وشات جي بي تي</span>
            </button>
            <button
              type="button"
              onClick={() => setTab('share')}
              className={`min-h-9 px-2 sm:px-3.5 py-1.5 rounded-lg text-[11px] sm:text-xs font-bold inline-flex items-center justify-center gap-1.5 text-center leading-tight sm:whitespace-nowrap transition-all cursor-pointer ${
                tab === 'share'
                  ? 'bg-white dark:bg-slate-900 text-teal-800 dark:text-teal-300 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              <ClipboardPaste className="w-3.5 h-3.5 shrink-0" />
              <span>مشاركة سريعة بدون إعداد</span>
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {tab === 'connect' ? (
            <>
              {/* Connector URL Box */}
              <div className="rounded-xl border border-teal-200 dark:border-teal-800/70 bg-teal-50/70 dark:bg-teal-950/30 p-4 space-y-2.5">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="text-xs font-bold text-teal-900 dark:text-teal-200">
                    رابط الموصل الخاص بمنصة خُطّة
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-teal-700 dark:text-teal-300">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>للقراءة فقط · مجاني · بدون مفاتيح</span>
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                  <div
                    dir="ltr"
                    className="flex-1 h-10 px-3 rounded-lg border border-teal-200 dark:border-teal-800 bg-white dark:bg-slate-950 text-xs font-mono text-slate-800 dark:text-slate-100 flex items-center overflow-x-auto select-all"
                  >
                    {mcpUrl}
                  </div>
                  <button
                    type="button"
                    onClick={() => void handleCopy('url', mcpUrl)}
                    className="h-10 px-4 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer shrink-0"
                  >
                    {copiedKey === 'url' ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>تم النسخ</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>نسخ الرابط</span>
                      </>
                    )}
                  </button>
                </div>

                <p className="text-[11px] text-teal-800/80 dark:text-teal-300/80 leading-relaxed">
                  عندما يبني لك كلود أو شات جي بي تي جدولاً، سيعطيك رابطاً مباشراً تضغط عليه فيفتح الجدول مرسوماً وجاهزاً داخل خُطّة فوراً.
                </p>
              </div>

              {/* Capabilities strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-3 flex items-start gap-2.5">
                  <Search className="w-4 h-4 text-teal-700 dark:text-teal-400 mt-0.5 shrink-0" />
                  <div>
                    <div className="text-xs font-bold text-slate-900 dark:text-white">
                      بحث في المقررات
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      يتصفح {courseBank.length} مقرراً والدكاترة والاختبارات.
                    </div>
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-3 flex items-start gap-2.5">
                  <BookOpen className="w-4 h-4 text-teal-700 dark:text-teal-400 mt-0.5 shrink-0" />
                  <div>
                    <div className="text-xs font-bold text-slate-900 dark:text-white">
                      فحص الشعب والتعارض
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      يتحقق من أوقات المحاضرات وتعارض النهائي.
                    </div>
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-3 flex items-start gap-2.5">
                  <CalendarCheck2 className="w-4 h-4 text-amber-600 dark:text-amber-400 mt-0.5 shrink-0" />
                  <div>
                    <div className="text-xs font-bold text-slate-900 dark:text-white">
                      توليد رابط جاهز
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      يفتح الجدول المقترح مباشرة داخل خُطّة.
                    </div>
                  </div>
                </div>
              </div>

              {/* Claude & ChatGPT setup guides */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Claude Guide */}
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/40 p-4 flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                      الربط مع كلود
                    </h3>
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300">
                      ويب وجوال
                    </span>
                  </div>
                  <ol className="space-y-2 text-xs text-slate-700 dark:text-slate-300 leading-relaxed list-decimal list-inside">
                    <li>افتح إعدادات حسابك في كلود ثم قسم الموصلات.</li>
                    <li>اضغط على خيار إضافة موصل مخصص.</li>
                    <li>اكتب الاسم «خُطّة» والصق الرابط المنسوخ بالأعلى.</li>
                    <li>اترك خيار تسجيل الدخول فارغاً ثم اضغط حفظ وتفعيل.</li>
                    <li>ابدأ محادثة جديدة وفعّل موصل خُطّة من أيقونة الأدوات.</li>
                  </ol>
                  <div className="mt-auto pt-2 border-t border-slate-200/80 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400">
                    متاح على الحساب المجاني (موصل واحد) والباقات المدفوعة.
                  </div>
                </div>

                {/* ChatGPT Guide */}
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/40 p-4 flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                      الربط مع شات جي بي تي
                    </h3>
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300">
                      عبر الويب
                    </span>
                  </div>
                  <ol className="space-y-2 text-xs text-slate-700 dark:text-slate-300 leading-relaxed list-decimal list-inside">
                    <li>افتح إعدادات شات جي بي تي على المتصفح ثم قسم التطبيقات أو الموصلات.</li>
                    <li>فعّل وضع المطور أو خيار إنشاء موصل مخصص إن ظهر لك.</li>
                    <li>اكتب الاسم «خُطّة» والصق رابط الموصل بالأعلى.</li>
                    <li>اختر «بدون مصادقة» ثم احفظ الموصل.</li>
                    <li>من داخل المحادثة اختر موصل خُطّة واطلب ترتيب جدولك.</li>
                  </ol>
                  <div className="mt-auto pt-2 border-t border-slate-200/80 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400">
                    تختلف خطوة الإضافة قليلاً حسب نوع الاشتراك في حسابك.
                  </div>
                </div>
              </div>

              {/* Starter Prompt */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-2.5">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="text-xs font-bold text-slate-900 dark:text-white">
                    جملة جاهزة لتبدأ بها المحادثة
                  </span>
                  <button
                    type="button"
                    onClick={() => void handleCopy('starter', starterMcpPrompt)}
                    className="h-8 px-3 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    {copiedKey === 'starter' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span>تم النسخ</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>نسخ الجملة</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800 rounded-lg p-3 leading-relaxed">
                  {starterMcpPrompt}
                </p>
              </div>
            </>
          ) : (
            <>
              {/* Zero-setup prompt sharing */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 p-4 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                      1. انسخ ملخص مقرراتك وقيودك
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed">
                      مناسبة إذا كنت تستخدم التطبيق على الجوال أو لا تريد إعداد موصل. الصق النص في كلود أو شات جي بي تي أو أي تطبيق آخر.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => void handleCopy('prompt', fullCopyPrompt)}
                    className="h-9 px-4 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer shrink-0 w-full sm:w-auto"
                  >
                    {copiedKey === 'prompt' ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>تم نسخ الملخص</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>نسخ الملخص</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="text-[11px] text-slate-500 dark:text-slate-400 flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span>
                    المقررات المضمنة:{' '}
                    <strong className="text-slate-700 dark:text-slate-200">
                      {enabledCourses.length > 0
                        ? enabledCourses.length
                        : 'عينة (اختر مقرراتك من القائمة الجانبية أولاً لملخص أدق)'}
                    </strong>
                  </span>
                  {enabledCourses.length > 0 && (
                    <span>
                      ({enabledCourses.map((c) => getCourseKey(c).split('::')[1]).join('، ')})
                    </span>
                  )}
                </div>

                <textarea
                  readOnly
                  value={fullCopyPrompt}
                  rows={6}
                  aria-label="ملخص المقررات والقيود الجاهز للنسخ"
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-3 text-[11px] text-slate-700 dark:text-slate-300 leading-relaxed focus:outline-none focus:ring-2 focus:ring-teal-500/30 resize-y"
                />
              </div>

              {/* Paste CRNs back */}
              <div className="rounded-xl border border-teal-200 dark:border-teal-800/70 bg-teal-50/50 dark:bg-teal-950/20 p-4 space-y-3">
                <div>
                  <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                    2. الصق أرقام الشعب المقترحة لفتح الجدول
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed">
                    بعد ما يعطيك الذكاء الاصطناعي أرقام الشعب المرجعية، الصقها هنا وسيتم تثبيتها وعرض جدولك فوراً.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={crnInput}
                    onChange={(e) => setCrnInput(e.target.value)}
                    placeholder="مثال: 10125, 10491, 23322"
                    dir="ltr"
                    className="flex-1 h-10 px-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs font-mono text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/40"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleApplyCrnText();
                      }
                    }}
                  />
                  <button
                    type="button"
                    onClick={handleApplyCrnText}
                    className="h-10 px-4 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer shrink-0"
                  >
                    <span>افتح الجدول</span>
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                </div>

                {applyFeedback && (
                  <div
                    className={`rounded-lg px-3 py-2 text-xs font-semibold flex items-center gap-2 ${
                      applyFeedback.type === 'success'
                        ? 'bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200'
                        : 'bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200'
                    }`}
                  >
                    {applyFeedback.type === 'success' ? (
                      <Check className="w-4 h-4 shrink-0" />
                    ) : (
                      <AlertCircle className="w-4 h-4 shrink-0" />
                    )}
                    <span>{applyFeedback.message}</span>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
