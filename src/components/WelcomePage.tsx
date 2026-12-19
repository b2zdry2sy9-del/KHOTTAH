import React from 'react';
import {
  ArrowLeft,
  CalendarRange,
  CheckCircle2,
  ImageDown,
  Lock,
  Moon,
  Plus,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Sun,
  UploadCloud,
  UserCheck,
} from 'lucide-react';

interface WelcomePageProps {
  courseBankCount: number;
  totalSectionsCount: number;
  darkMode: boolean;
  isOwnerMode?: boolean;
  onToggleDarkMode: () => void;
  onStartFromBank: () => void;
  onStartFromBanner: () => void;
  onStartWithDemo: () => void;
  onEnterWorkspace: () => void;
  onOpenOwnerUnlock?: () => void;
}

export const WelcomePage: React.FC<WelcomePageProps> = ({
  courseBankCount,
  totalSectionsCount,
  darkMode,
  isOwnerMode = false,
  onToggleDarkMode,
  onStartFromBank,
  onStartFromBanner,
  onStartWithDemo,
  onEnterWorkspace,
  onOpenOwnerUnlock,
}) => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      {/* Top Bar — 3-Zone Contract */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/95 dark:bg-slate-950/95 backdrop-blur-xs">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-6">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer group"
          >
            <span className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center group-hover:bg-indigo-700 transition-colors">
              <CalendarRange className="w-4 h-4" aria-hidden="true" />
            </span>
            <span className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              خُطّة
            </span>
          </button>

          {/* Zone 2: Clean Text Nav Links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-slate-600 dark:text-slate-400">
            <a
              href="#how-it-works"
              className="hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              كيف تعمل
            </a>
            <a
              href="#features"
              className="hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              المميزات
            </a>
            <a
              href="#start-options"
              className="hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              طرق البدء
            </a>
          </nav>

          {/* Zone 3: Theme Toggle + Single Primary Action */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onToggleDarkMode}
              aria-label={
                darkMode ? 'التبديل إلى الوضع الفاتح' : 'التبديل إلى الوضع الداكن'
              }
              className="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-600 dark:text-slate-300 flex items-center justify-center transition-colors cursor-pointer"
            >
              {darkMode ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>
            <button
              type="button"
              onClick={onEnterWorkspace}
              className="h-9 px-4 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              <span>ابدأ بناء جدولك</span>
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Split */}
        <section className="border-b border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-900/40">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-12 sm:py-16 lg:py-20 grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Right Column: Proposition & Primary Action */}
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6 text-right">
              <p className="text-xs sm:text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                مخطط الجداول الجامعية لنظام بانر
              </p>

              <h1
                className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.24]"
                style={{ textWrap: 'balance' }}
              >
                رتّب جدولك الجامعي بدقة، وبدون تعارض محاضرات أو اختبارات
              </h1>

              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-[1.75] max-w-xl">
                {isOwnerMode
                  ? 'اختر مقرراتك من المخزن الجاهز أو استوردها من لقطات شاشة بانر، حدّد أيام الإجازة وأوقاتك المناسبة، واحصل فوراً على جميع الجداول المتوافقة مع إمكانية حفظها كصورة واضحة وقت التسجيل.'
                  : 'اختر مقرراتك من المخزن الجاهز، حدّد أيام الإجازة وأوقات دوامك المفضّلة، واحصل فوراً على جميع الجداول المتوافقة مع إمكانية حفظها كصورة واضحة وقت التسجيل.'}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={onStartFromBank}
                  className="h-11 px-5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  <span>اختر مقرراتك من المخزن</span>
                </button>

                {isOwnerMode && (
                  <button
                    type="button"
                    onClick={onStartFromBanner}
                    className="h-11 px-4 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                  >
                    <UploadCloud
                      className="w-4 h-4 text-indigo-600 dark:text-indigo-400"
                      aria-hidden="true"
                    />
                    <span>استيراد من بانر</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={onStartWithDemo}
                  className="h-11 px-3 rounded-lg text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                  <span>تجربة مثال جاهز</span>
                </button>
              </div>

              {/* Clean Unboxed Factual Metadata */}
              <div className="pt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                <span>{courseBankCount} مقرراً جاهزاً</span>
                <span aria-hidden="true">·</span>
                <span>{totalSectionsCount} شعبة بمواعيد الفاينل</span>
                {isOwnerMode && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>استيراد الصور وPDF</span>
                  </>
                )}
                <span aria-hidden="true">·</span>
                <span>حفظ كصورة PNG بيضاء</span>
              </div>
            </div>

            {/* Left Column: Authentic Live-Style Schedule Preview Card */}
            <div className="lg:col-span-6 flex items-stretch">
              <div
                aria-label="معاينة شكل الجدول داخل الأداة"
                className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col justify-between overflow-hidden"
              >
                {/* Preview Top Strip */}
                <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/70 flex items-center justify-between gap-3">
                  <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
                    نموذج جدول متوافق · خطة #1
                  </div>
                  <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                    4 أيام دوام · الخميس أوف · 8:00 ص – 11:50 ص
                  </div>
                </div>

                {/* Mini RTL Timetable Visual */}
                <div className="p-4 flex-1 flex flex-col justify-center space-y-3">
                  <div className="grid grid-cols-5 gap-2 text-center text-[11px] font-bold text-slate-600 dark:text-slate-300">
                    <div className="py-1.5 rounded-md bg-slate-100/80 dark:bg-slate-800/70">
                      الأحد
                    </div>
                    <div className="py-1.5 rounded-md bg-slate-100/80 dark:bg-slate-800/70">
                      الاثنين
                    </div>
                    <div className="py-1.5 rounded-md bg-slate-100/80 dark:bg-slate-800/70">
                      الثلاثاء
                    </div>
                    <div className="py-1.5 rounded-md bg-slate-100/80 dark:bg-slate-800/70">
                      الأربعاء
                    </div>
                    <div className="py-1.5 rounded-md bg-slate-50 dark:bg-slate-900 text-slate-400 dark:text-slate-500 border border-dashed border-slate-200 dark:border-slate-800">
                      الخميس (أوف)
                    </div>
                  </div>

                  <div className="grid grid-cols-5 gap-2 items-start">
                    {/* Sunday */}
                    <div className="space-y-2">
                      <div className="rounded-lg bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800/80 p-2 space-y-1">
                        <div className="text-[11px] font-bold text-indigo-950 dark:text-indigo-100 truncate">
                          فقه الأسرة 2
                        </div>
                        <div className="text-[10px] font-semibold text-indigo-700 dark:text-indigo-300 tabular-nums">
                          8:00 – 9:50 ص
                        </div>
                      </div>
                      <div className="rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/80 p-2 space-y-1">
                        <div className="text-[11px] font-bold text-emerald-950 dark:text-emerald-100 truncate">
                          نظام المرافعات
                        </div>
                        <div className="text-[10px] font-semibold text-emerald-700 dark:text-emerald-300 tabular-nums">
                          10:00 – 11:50 ص
                        </div>
                      </div>
                    </div>

                    {/* Monday */}
                    <div className="space-y-2">
                      <div className="rounded-lg bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800/80 p-2 space-y-1">
                        <div className="text-[11px] font-bold text-sky-950 dark:text-sky-100 truncate">
                          فقه القضاء
                        </div>
                        <div className="text-[10px] font-semibold text-sky-700 dark:text-sky-300 tabular-nums">
                          8:00 – 9:50 ص
                        </div>
                      </div>
                      <div className="rounded-lg bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800/80 p-2 space-y-1">
                        <div className="text-[11px] font-bold text-amber-950 dark:text-amber-100 truncate">
                          القانون الدولي
                        </div>
                        <div className="text-[10px] font-semibold text-amber-700 dark:text-amber-300 tabular-nums">
                          10:00 – 11:50 ص
                        </div>
                      </div>
                    </div>

                    {/* Tuesday */}
                    <div className="space-y-2">
                      <div className="rounded-lg bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800/80 p-2 space-y-1">
                        <div className="text-[11px] font-bold text-indigo-950 dark:text-indigo-100 truncate">
                          فقه الأسرة 2
                        </div>
                        <div className="text-[10px] font-semibold text-indigo-700 dark:text-indigo-300 tabular-nums">
                          8:00 – 9:50 ص
                        </div>
                      </div>
                      <div className="rounded-lg bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800/80 p-2 space-y-1">
                        <div className="text-[11px] font-bold text-rose-950 dark:text-rose-100 truncate">
                          نظام الإثبات
                        </div>
                        <div className="text-[10px] font-semibold text-rose-700 dark:text-rose-300 tabular-nums">
                          10:00 – 11:50 ص
                        </div>
                      </div>
                    </div>

                    {/* Wednesday */}
                    <div className="space-y-2">
                      <div className="rounded-lg bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800/80 p-2 space-y-1">
                        <div className="text-[11px] font-bold text-sky-950 dark:text-sky-100 truncate">
                          فقه القضاء
                        </div>
                        <div className="text-[10px] font-semibold text-sky-700 dark:text-sky-300 tabular-nums">
                          8:00 – 9:50 ص
                        </div>
                      </div>
                      <div className="rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/80 p-2 space-y-1">
                        <div className="text-[11px] font-bold text-emerald-950 dark:text-emerald-100 truncate">
                          نظام المرافعات
                        </div>
                        <div className="text-[10px] font-semibold text-emerald-700 dark:text-emerald-300 tabular-nums">
                          10:00 – 11:50 ص
                        </div>
                      </div>
                    </div>

                    {/* Thursday Off */}
                    <div className="h-[112px] rounded-lg border border-dashed border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 flex items-center justify-center text-[11px] font-medium text-slate-400 dark:text-slate-500">
                      يوم إجازة
                    </div>
                  </div>
                </div>

                {/* Preview Bottom Registration Strip */}
                <div className="px-4 py-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                  <div className="font-semibold text-slate-700 dark:text-slate-300 tabular-nums">
                    أرقام المرجع (CRN):{' '}
                    <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                      45123 · 45189 · 45210
                    </span>
                  </div>
                  <div className="text-slate-500 dark:text-slate-400 tabular-nums">
                    الاختبارات النهائية: 9 – 16 يونيو 2027 (بدون تعارض)
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How it Works — Editorial Numbered Sequence */}
        <section
          id="how-it-works"
          className="max-w-[1280px] mx-auto px-4 sm:px-8 py-14 sm:py-16 space-y-8"
        >
          <div className="max-w-2xl space-y-2">
            <h2
              className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white"
              style={{ textWrap: 'balance' }}
            >
              ثلاث خطوات من اختيار المواد إلى جاهزية التسجيل في بانر
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              صُممت خُطّة لتختصر وقت المقارنة اليدوية بين عشرات الشعب وتجنبك
              التعارضات المفاجئة.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 sm:gap-8 border-t border-slate-200 dark:border-slate-800 pt-8">
            <div className="space-y-2.5">
              <div className="text-sm font-mono font-bold text-indigo-600 dark:text-indigo-400 tabular-nums">
                01.
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {isOwnerMode
                  ? 'أضف مقرراتك بالطريقة الأنسب لك'
                  : 'اختر مقرراتك من المخزن الجاهز'}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {isOwnerMode
                  ? `اختر موادك مباشرة من المخزن المدمج (${courseBankCount} مقرراً محدّثاً)، أو ارفع صورة شاشة أو ملف PDF من بانر لاستخراج الشعب وأوقاتها تلقائياً.`
                  : `تصفح ${courseBankCount} مقرراً مدمجاً ومحدّثاً مع استعراض جميع الشعب وأسماء المحاضرين والمقاعد المتبقية وإضافتها بضغطة زر.`}
              </p>
            </div>

            <div className="space-y-2.5">
              <div className="text-sm font-mono font-bold text-indigo-600 dark:text-indigo-400 tabular-nums">
                02.
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                حدّد تفضيلاتك وأيام الإجازة
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {isOwnerMode
                  ? 'اختر أيام الأوف ونطاق ساعات الدوام، واستبعد الشعب المغلقة أو تعارض اختبارين في نفس اليوم — أو اكتب رغبتك للمساعد الذكي بالعامية.'
                  : 'اختر أيام الأوف ونطاق ساعات الدوام، وحدّد المحاضر المفضّل لكل مقرر مع استبعاد الشعب المغلقة وتعارض اختبارين في نفس اليوم.'}
              </p>
            </div>

            <div className="space-y-2.5">
              <div className="text-sm font-mono font-bold text-indigo-600 dark:text-indigo-400 tabular-nums">
                03.
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                اعتمد خطتك واحفظها كصورة كاملة
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                تنقل بين الخيارات المتوافقة، بدّل الشعب من داخل الجدول مع متابعة
                المقاعد، ثم نزّل صورة بيضاء واضحة تشمل الجدول وأرقام الـ CRN
                والفاينل.
              </p>
            </div>
          </div>
        </section>

        {/* Core Capabilities */}
        <section
          id="features"
          className="border-t border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-900/40"
        >
          <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-14 sm:py-16 space-y-8">
            <div className="max-w-2xl space-y-2">
              <h2
                className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white"
                style={{ textWrap: 'balance' }}
              >
                أدوات عملية مصممة لوقت التسجيل الفعلي
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                كل تفصيل في الأداة يخدم سرعة اتخاذ القرار قبل فتح الشعب أو أثناء
                تعديل الجدول.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/60 p-5 sm:p-6 space-y-2">
                <div className="flex items-center gap-2.5 text-slate-900 dark:text-white">
                  <ShieldCheck
                    className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0"
                    aria-hidden="true"
                  />
                  <h3 className="text-base font-bold">
                    فحص تعارض المحاضرات والفاينل
                  </h3>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  يمنع المحرك توليد أي جدول تتداخل فيه أوقات المحاضرات أو مواعيد
                  الاختبارات النهائية، مع خيار منع اجتماع أكثر من اختبار نهائي في
                  نفس اليوم.
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/60 p-5 sm:p-6 space-y-2">
                <div className="flex items-center gap-2.5 text-slate-900 dark:text-white">
                  <RefreshCw
                    className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0"
                    aria-hidden="true"
                  />
                  <h3 className="text-base font-bold">
                    تبديل فوري للشعب وخطة بديلة عند الامتلاء
                  </h3>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  اضغط على أي محاضرة في الجدول لاستعراض الشعب البديلة المتوافقة
                  ومعرفة المقاعد المتبقية، أو اضغط «امتلأت» للانتقال لأقرب جدول
                  بديل فوراً.
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/60 p-5 sm:p-6 space-y-2">
                <div className="flex items-center gap-2.5 text-slate-900 dark:text-white">
                  {isOwnerMode ? (
                    <Sparkles
                      className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0"
                      aria-hidden="true"
                    />
                  ) : (
                    <UserCheck
                      className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0"
                      aria-hidden="true"
                    />
                  )}
                  <h3 className="text-base font-bold">
                    {isOwnerMode
                      ? 'فهم الرغبات بالعامية وشرح أسباب التعارض'
                      : 'تخصيص المحاضرين وترتيب الجداول'}
                  </h3>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {isOwnerMode
                    ? 'اكتب تفضيلك مثل «أبي أوف الخميس ودوام بعد 9» لضبط القيود تلقائياً، وعند حدوث تعارض يشرح لك المساعد السبب ويقترح حلولاً بضغطة زر.'
                    : 'عيّن محاضراً مفضّلاً لأي مقرر، ورتّب النتائج حسب الخروج المبكر أو تقليل الفراغات أو تقليل أيام الدوام، مع حفظ الجداول المفضلة للمقارنة.'}
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/60 p-5 sm:p-6 space-y-2">
                <div className="flex items-center gap-2.5 text-slate-900 dark:text-white">
                  <ImageDown
                    className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0"
                    aria-hidden="true"
                  />
                  <h3 className="text-base font-bold">
                    حفظ الجدول كصورة بيضاء متكاملة
                  </h3>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  بضغطة واحدة احصل على صورة PNG عالية الدقة تضم الشبكة الأسبوعية
                  كاملة مع جدول تفاصيل المقررات وأرقام المرجع ومواعيد الاختبارات
                  النهائية.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Closing Action Band */}
        <section
          id="start-options"
          className="max-w-[1280px] mx-auto px-4 sm:px-8 py-14 sm:py-16"
        >
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>جاهز للبدء فوراً بدون تسجيل دخول</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                ابدأ ببناء جدولك الدراسي الآن
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                تُحفظ اختياراتك ومقرراتك تلقائياً على جهازك لتعود إليها في أي
                وقت.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={onStartFromBank}
                className="h-11 px-5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer transition-colors"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>اختيار من المخزن ({courseBankCount})</span>
              </button>
              {isOwnerMode && (
                <button
                  type="button"
                  onClick={onStartFromBanner}
                  className="h-11 px-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer transition-colors"
                >
                  <UploadCloud className="w-4 h-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
                  <span>استيراد من بانر</span>
                </button>
              )}
              <button
                type="button"
                onClick={onEnterWorkspace}
                className="h-11 px-4 rounded-lg text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white whitespace-nowrap cursor-pointer transition-colors"
              >
                فتح المخطط
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-6 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-800 dark:text-slate-200">
              خُطّة
            </span>
            <span aria-hidden="true">·</span>
            <span>بياناتك محفوظة محلياً على متصفحك</span>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onEnterWorkspace}
              className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline whitespace-nowrap cursor-pointer"
            >
              الانتقال إلى مخطط الجداول
            </button>
            {onOpenOwnerUnlock && !isOwnerMode && (
              <button
                type="button"
                onClick={onOpenOwnerUnlock}
                title="وضع المالك"
                aria-label="فتح وضع المالك"
                className="p-1 text-slate-300 dark:text-slate-700 hover:text-slate-500 dark:hover:text-slate-400 transition-colors cursor-pointer"
              >
                <Lock className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
};
