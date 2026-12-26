import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Bell,
  CalendarPlus,
  Check,
  Clock,
  Copy,
  ImageDown,
  Link2,
  Lock,
  Plus,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Sparkles,
  UploadCloud,
} from 'lucide-react';
import { KhuttaLogo } from './KhuttaLogo';
import { PWAInstallButton } from './PWAInstallButton';
import { ThemeSwitcher } from './ThemeSwitcher';
import { VersionBadge } from './VersionBadge';
import { XAccountLink } from './XAccountLink';
import { getAppTheme, type AppThemeId } from '../themes';

interface WelcomePageProps {
  courseBankCount: number;
  totalSectionsCount: number;
  darkMode: boolean;
  accentTheme: AppThemeId;
  isOwnerMode?: boolean;
  onToggleDarkMode: () => void;
  onChangeAccentTheme: (theme: AppThemeId) => void;
  onStartFromBank: () => void;
  onStartFromBanner: () => void;
  onStartWithDemo: () => void;
  onEnterWorkspace: () => void;
  onOpenAiConnect?: () => void;
  onOpenOwnerUnlock?: () => void;
}

type PreviewTab = 'week' | 'finals' | 'wallpaper';
type WallpaperTheme = 'light' | 'dark' | 'emerald';
type DemoPlan = 'early' | 'compact';

interface DemoCourseBlock {
  id: string;
  title: string;
  code: string;
  crn: string;
  instructor: string;
  seats: string;
  time: string;
  day: 'U' | 'M' | 'T' | 'W' | 'R';
  cardClass: string;
  timeClass: string;
  dotBg: string;
}

const DEMO_DAYS: { code: 'U' | 'M' | 'T' | 'W' | 'R'; label: string }[] = [
  { code: 'U', label: 'الأحد' },
  { code: 'M', label: 'الاثنين' },
  { code: 'T', label: 'الثلاثاء' },
  { code: 'W', label: 'الأربعاء' },
  { code: 'R', label: 'الخميس' },
];

const DEMO_PLANS: Record<
  DemoPlan,
  { label: string; range: string; daysOff: 'R' | 'W'; blocks: DemoCourseBlock[] }
> = {
  early: {
    label: 'ينتهي مبكراً',
    range: '8:00 ص – 11:50 ص',
    daysOff: 'R',
    blocks: [
      {
        id: 'u1',
        title: 'فقه الأسرة 2',
        code: '1451',
        crn: '45123',
        instructor: 'د. عبدالله السديس',
        seats: '14 مقعد متاح',
        time: '8:00 – 9:50 ص',
        day: 'U',
        cardClass: 'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-200 dark:border-indigo-800/80 text-indigo-950 dark:text-indigo-100',
        timeClass: 'text-indigo-700 dark:text-indigo-300',
        dotBg: 'bg-indigo-500',
      },
      {
        id: 'u2',
        title: 'نظام المرافعات',
        code: '1457',
        crn: '45189',
        instructor: 'د. محمد العثمان',
        seats: '9 مقاعد متاحة',
        time: '10:00 – 11:50 ص',
        day: 'U',
        cardClass: 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-800/80 text-emerald-950 dark:text-emerald-100',
        timeClass: 'text-emerald-700 dark:text-emerald-300',
        dotBg: 'bg-emerald-500',
      },
      {
        id: 'm1',
        title: 'فقه القضاء',
        code: '1356',
        crn: '45210',
        instructor: 'د. خالد المطيري',
        seats: '18 مقعد متاح',
        time: '8:00 – 9:50 ص',
        day: 'M',
        cardClass: 'bg-sky-50 dark:bg-sky-950/60 border-sky-200 dark:border-sky-800/80 text-sky-950 dark:text-sky-100',
        timeClass: 'text-sky-700 dark:text-sky-300',
        dotBg: 'bg-sky-500',
      },
      {
        id: 'm2',
        title: 'القانون الدولي',
        code: '1352',
        crn: '45244',
        instructor: 'د. ناصر الدوسري',
        seats: '22 مقعد متاح',
        time: '10:00 – 11:50 ص',
        day: 'M',
        cardClass: 'bg-amber-50 dark:bg-amber-950/60 border-amber-200 dark:border-amber-800/80 text-amber-950 dark:text-amber-100',
        timeClass: 'text-amber-700 dark:text-amber-300',
        dotBg: 'bg-amber-500',
      },
      {
        id: 't1',
        title: 'فقه الأسرة 2',
        code: '1451',
        crn: '45123',
        instructor: 'د. عبدالله السديس',
        seats: '14 مقعد متاح',
        time: '8:00 – 9:50 ص',
        day: 'T',
        cardClass: 'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-200 dark:border-indigo-800/80 text-indigo-950 dark:text-indigo-100',
        timeClass: 'text-indigo-700 dark:text-indigo-300',
        dotBg: 'bg-indigo-500',
      },
      {
        id: 't2',
        title: 'نظام الإثبات',
        code: '1458',
        crn: '45288',
        instructor: 'د. تميم السلوم',
        seats: '7 مقاعد متاحة',
        time: '10:00 – 11:50 ص',
        day: 'T',
        cardClass: 'bg-rose-50 dark:bg-rose-950/60 border-rose-200 dark:border-rose-800/80 text-rose-950 dark:text-rose-100',
        timeClass: 'text-rose-700 dark:text-rose-300',
        dotBg: 'bg-rose-500',
      },
      {
        id: 'w1',
        title: 'فقه القضاء',
        code: '1356',
        crn: '45210',
        instructor: 'د. خالد المطيري',
        seats: '18 مقعد متاح',
        time: '8:00 – 9:50 ص',
        day: 'W',
        cardClass: 'bg-sky-50 dark:bg-sky-950/60 border-sky-200 dark:border-sky-800/80 text-sky-950 dark:text-sky-100',
        timeClass: 'text-sky-700 dark:text-sky-300',
        dotBg: 'bg-sky-500',
      },
      {
        id: 'w2',
        title: 'نظام المرافعات',
        code: '1457',
        crn: '45189',
        instructor: 'د. محمد العثمان',
        seats: '9 مقاعد متاحة',
        time: '10:00 – 11:50 ص',
        day: 'W',
        cardClass: 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-800/80 text-emerald-950 dark:text-emerald-100',
        timeClass: 'text-emerald-700 dark:text-emerald-300',
        dotBg: 'bg-emerald-500',
      },
    ],
  },
  compact: {
    label: 'أقل أيام دوام',
    range: '9:00 ص – 2:30 م',
    daysOff: 'W',
    blocks: [
      {
        id: 'cu1',
        title: 'فقه الأسرة 2',
        code: '1451',
        crn: '45131',
        instructor: 'د. فهد الشمري',
        seats: '11 مقعد متاح',
        time: '9:00 – 10:50 ص',
        day: 'U',
        cardClass: 'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-200 dark:border-indigo-800/80 text-indigo-950 dark:text-indigo-100',
        timeClass: 'text-indigo-700 dark:text-indigo-300',
        dotBg: 'bg-indigo-500',
      },
      {
        id: 'cu2',
        title: 'نظام الإثبات',
        code: '1458',
        crn: '45295',
        instructor: 'د. تميم السلوم',
        seats: '5 مقاعد متاحة',
        time: '11:00 – 12:50 م',
        day: 'U',
        cardClass: 'bg-rose-50 dark:bg-rose-950/60 border-rose-200 dark:border-rose-800/80 text-rose-950 dark:text-rose-100',
        timeClass: 'text-rose-700 dark:text-rose-300',
        dotBg: 'bg-rose-500',
      },
      {
        id: 'cm1',
        title: 'فقه القضاء',
        code: '1356',
        crn: '45218',
        instructor: 'د. خالد المطيري',
        seats: '15 مقعد متاح',
        time: '9:00 – 10:50 ص',
        day: 'M',
        cardClass: 'bg-sky-50 dark:bg-sky-950/60 border-sky-200 dark:border-sky-800/80 text-sky-950 dark:text-sky-100',
        timeClass: 'text-sky-700 dark:text-sky-300',
        dotBg: 'bg-sky-500',
      },
      {
        id: 'cm2',
        title: 'القانون الدولي',
        code: '1352',
        crn: '45250',
        instructor: 'د. ناصر الدوسري',
        seats: '19 مقعد متاح',
        time: '11:00 – 12:50 م',
        day: 'M',
        cardClass: 'bg-amber-50 dark:bg-amber-950/60 border-amber-200 dark:border-amber-800/80 text-amber-950 dark:text-amber-100',
        timeClass: 'text-amber-700 dark:text-amber-300',
        dotBg: 'bg-amber-500',
      },
      {
        id: 'ct1',
        title: 'نظام المرافعات',
        code: '1457',
        crn: '45194',
        instructor: 'د. محمد العثمان',
        seats: '10 مقاعد متاحة',
        time: '10:00 – 11:50 ص',
        day: 'T',
        cardClass: 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-800/80 text-emerald-950 dark:text-emerald-100',
        timeClass: 'text-emerald-700 dark:text-emerald-300',
        dotBg: 'bg-emerald-500',
      },
      {
        id: 'cr1',
        title: 'فقه الأسرة 2',
        code: '1451',
        crn: '45131',
        instructor: 'د. فهد الشمري',
        seats: '11 مقعد متاح',
        time: '9:00 – 10:50 ص',
        day: 'R',
        cardClass: 'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-200 dark:border-indigo-800/80 text-indigo-950 dark:text-indigo-100',
        timeClass: 'text-indigo-700 dark:text-indigo-300',
        dotBg: 'bg-indigo-500',
      },
      {
        id: 'cr2',
        title: 'نظام المرافعات',
        code: '1457',
        crn: '45194',
        instructor: 'د. محمد العثمان',
        seats: '10 مقاعد متاحة',
        time: '12:40 – 2:30 م',
        day: 'R',
        cardClass: 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-800/80 text-emerald-950 dark:text-emerald-100',
        timeClass: 'text-emerald-700 dark:text-emerald-300',
        dotBg: 'bg-emerald-500',
      },
    ],
  },
};

const DEMO_FINALS = [
  {
    header: 'الثلاثاء - 1 يونيو',
    countdown: 'باقي 164 يوم',
    title: 'أساسيات الذكاء الاصطناعي',
    hijri: '26 ذو الحجة 1448 هـ',
    time: '9:30 ص – 11:00 ص',
    crn: '10838',
    cardClass: 'bg-lime-950/90 border-lime-400 text-white',
    metaClass: 'text-lime-200',
  },
  {
    header: 'الأحد - 6 يونيو',
    countdown: 'باقي 169 يوم',
    title: 'نظام الإثبات والتنفيذ',
    hijri: '1 محرم 1449 هـ',
    time: '10:30 ص – 12:30 م',
    crn: '45288',
    cardClass: 'bg-cyan-950/90 border-cyan-400 text-white',
    metaClass: 'text-cyan-200',
  },
  {
    header: 'الاثنين - 7 يونيو',
    countdown: 'باقي 170 يوم',
    title: 'القانون الدولي',
    hijri: '2 محرم 1449 هـ',
    time: '8:00 ص – 10:00 ص',
    crn: '45244',
    cardClass: 'bg-amber-950/90 border-amber-400 text-white',
    metaClass: 'text-amber-200',
  },
];

const WALLPAPER_THEMES: Record<
  WallpaperTheme,
  {
    label: string;
    swatch: string;
    bg: string;
    clock: string;
    subtext: string;
    surface: string;
    border: string;
    cellHeader: string;
    accentText: string;
  }
> = {
  light: {
    label: 'فاتح',
    swatch: 'bg-white border-slate-300',
    bg: 'bg-slate-50',
    clock: 'text-slate-900',
    subtext: 'text-slate-500',
    surface: 'bg-white',
    border: 'border-slate-200',
    cellHeader: 'bg-slate-100 text-slate-700',
    accentText: 'text-teal-700',
  },
  dark: {
    label: 'ليلي',
    swatch: 'bg-slate-900 border-slate-600',
    bg: 'bg-[#0B1120]',
    clock: 'text-white',
    subtext: 'text-slate-400',
    surface: 'bg-slate-900/90',
    border: 'border-slate-800',
    cellHeader: 'bg-slate-800/80 text-slate-200',
    accentText: 'text-teal-300',
  },
  emerald: {
    label: 'ثيمك',
    swatch: 'bg-teal-700 border-amber-300',
    bg: 'bg-teal-50',
    clock: 'text-teal-950',
    subtext: 'text-teal-800/80',
    surface: 'bg-white',
    border: 'border-teal-200',
    cellHeader: 'bg-teal-700 text-white',
    accentText: 'text-amber-700',
  },
};

export const WelcomePage: React.FC<WelcomePageProps> = ({
  courseBankCount,
  totalSectionsCount,
  darkMode,
  accentTheme,
  isOwnerMode = false,
  onToggleDarkMode,
  onChangeAccentTheme,
  onStartFromBank,
  onStartFromBanner,
  onStartWithDemo,
  onEnterWorkspace,
  onOpenAiConnect,
  onOpenOwnerUnlock,
}) => {
  const activeThemeLabel = getAppTheme(accentTheme).label;
  const [previewTab, setPreviewTab] = useState<PreviewTab>('week');
  const [demoPlan, setDemoPlan] = useState<DemoPlan>('early');
  const [selectedBlockId, setSelectedBlockId] = useState<string>('u1');
  const [copiedDemoCrn, setCopiedDemoCrn] = useState<string | null>(null);
  const [wallpaperTheme, setWallpaperTheme] = useState<WallpaperTheme>('emerald');
  const [wallpaperShowFinals, setWallpaperShowFinals] = useState(true);
  const [wallpaperShowCrn, setWallpaperShowCrn] = useState(false);
  const [reminderPreview, setReminderPreview] = useState<'both' | 'hours'>('both');

  const activePlan = DEMO_PLANS[demoPlan];
  const selectedBlock = useMemo(
    () =>
      activePlan.blocks.find((b) => b.id === selectedBlockId) ??
      activePlan.blocks[0],
    [activePlan, selectedBlockId]
  );
  const wpStyle = WALLPAPER_THEMES[wallpaperTheme];

  const handleCopyDemoCrn = async (crn: string) => {
    try {
      await navigator.clipboard.writeText(crn);
      setCopiedDemoCrn(crn);
      setTimeout(() => setCopiedDemoCrn((prev) => (prev === crn ? null : prev)), 1600);
    } catch {
      setCopiedDemoCrn(crn);
      setTimeout(() => setCopiedDemoCrn((prev) => (prev === crn ? null : prev)), 1600);
    }
  };

  const handleSwitchPlan = (plan: DemoPlan) => {
    setDemoPlan(plan);
    setSelectedBlockId(DEMO_PLANS[plan].blocks[0].id);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      {/* Top Bar — 3-Zone Contract */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/95 dark:bg-slate-950/95 backdrop-blur-xs">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-3 sm:gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer group"
          >
            <KhuttaLogo className="w-8 h-8 rounded-lg shadow-xs group-hover:scale-[1.03] transition-transform" />
            <span className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              خُطّة
            </span>
          </button>

          {/* Zone 2: Clean Text Nav Links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-slate-600 dark:text-slate-400">
            <a
              href="#interactive-preview"
              className="hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              جرّب المعاينة
            </a>
            <a
              href="#features"
              className="hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              المميزات
            </a>
            <a
              href="#how-it-works"
              className="hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              كيف تعمل
            </a>
          </nav>

          {/* Zone 3: Theme Switcher + Install App + Single Primary Action */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <PWAInstallButton compact />
            <ThemeSwitcher
              accentTheme={accentTheme}
              onChangeAccentTheme={onChangeAccentTheme}
              darkMode={darkMode}
              onToggleDarkMode={onToggleDarkMode}
              compact
            />
            <button
              type="button"
              onClick={onEnterWorkspace}
              className="h-9 px-3 sm:px-4 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              <span>ابدأ بناء جدولك</span>
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Split with Interactive Multi-Mode Preview */}
        <section
          id="interactive-preview"
          className="border-b border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-900/40"
        >
          <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-10 sm:py-14 lg:py-16 grid lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Right Column: Clear Value Proposition & Actions */}
            <div className="lg:col-span-5 flex flex-col justify-center space-y-6 text-right">
              <p className="text-xs sm:text-sm font-semibold text-teal-700 dark:text-teal-400">
                منظم الجداول لطلاب كلية الشريعة
              </p>

              <h1
                className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.22]"
                style={{ textWrap: 'balance' }}
              >
                رتّب جدولك بدقة، واحفظه كخلفية جوال وتقويم اختبارات جاهز
              </h1>

              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-[1.75]">
                اختر مقرراتك من الدليل الجاهز، تجنّب تعارض المحاضرات والنهائي تلقائياً، اربط حسابك بكلود أو شات جي بي تي، وصدّر اختباراتك النهائية لتقويم جوالك مع تنبيهات قبل كل اختبار.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={onStartFromBank}
                  className="h-11 px-5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  <span>اختر مقرراتك الآن</span>
                </button>

                <button
                  type="button"
                  onClick={onStartWithDemo}
                  className="h-11 px-3.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-sm font-semibold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-teal-700 dark:text-teal-400" aria-hidden="true" />
                  <span>تجربة مثال جاهز</span>
                </button>

                {onOpenAiConnect && (
                  <button
                    type="button"
                    onClick={onOpenAiConnect}
                    className="h-11 px-2.5 rounded-lg text-sm font-semibold text-teal-700 dark:text-teal-400 hover:underline inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Link2 className="w-4 h-4" aria-hidden="true" />
                    <span>ربط الذكاء الاصطناعي</span>
                  </button>
                )}

                {isOwnerMode && (
                  <button
                    type="button"
                    onClick={onStartFromBanner}
                    className="h-11 px-3.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                  >
                    <UploadCloud className="w-4 h-4 text-teal-700 dark:text-teal-400" aria-hidden="true" />
                    <span>استيراد من بانر</span>
                  </button>
                )}
              </div>

              {/* Unboxed Factual Metadata */}
              <div className="pt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                <span>{courseBankCount} مقرراً جاهزاً</span>
                <span aria-hidden="true">·</span>
                <span>{totalSectionsCount} شعبة</span>
                <span aria-hidden="true">·</span>
                <span>تصدير خلفية 3 ثيمات</span>
                <span aria-hidden="true">·</span>
                <span>بدون تسجيل دخول</span>
              </div>
            </div>

            {/* Left Column: Interactive 3-Mode Live Sandbox */}
            <div className="lg:col-span-7 flex items-stretch">
              <div
                aria-label="معاينة تفاعلية لمزايا منصة خُطّة"
                className="w-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 flex flex-col justify-between overflow-hidden"
              >
                {/* Interactive Segmented Mode Switcher */}
                <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800/80">
                    <button
                      type="button"
                      onClick={() => setPreviewTab('week')}
                      className={`px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                        previewTab === 'week'
                          ? 'bg-white dark:bg-slate-900 text-teal-800 dark:text-teal-300 shadow-xs'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      الجدول الأسبوعي
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreviewTab('finals')}
                      className={`px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                        previewTab === 'finals'
                          ? 'bg-white dark:bg-slate-900 text-teal-800 dark:text-teal-300 shadow-xs'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      الاختبارات النهائية
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreviewTab('wallpaper')}
                      className={`px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                        previewTab === 'wallpaper'
                          ? 'bg-white dark:bg-slate-900 text-teal-800 dark:text-teal-300 shadow-xs'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      خلفية الجوال
                    </button>
                  </div>

                  {previewTab === 'week' && (
                    <div className="inline-flex items-center gap-1 p-0.5 rounded-lg bg-slate-100 dark:bg-slate-800/80 text-[11px] font-semibold">
                      <button
                        type="button"
                        onClick={() => handleSwitchPlan('early')}
                        className={`px-2.5 py-1 rounded-md whitespace-nowrap transition-colors cursor-pointer ${
                          demoPlan === 'early'
                            ? 'bg-teal-700 text-white'
                            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                        }`}
                      >
                        خطة 1: مبكرة
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSwitchPlan('compact')}
                        className={`px-2.5 py-1 rounded-md whitespace-nowrap transition-colors cursor-pointer ${
                          demoPlan === 'compact'
                            ? 'bg-teal-700 text-white'
                            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                        }`}
                      >
                        خطة 2: خفيفة
                      </button>
                    </div>
                  )}

                  {previewTab === 'finals' && (
                    <div className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                      <Bell className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400" />
                      <button
                        type="button"
                        onClick={() => setReminderPreview('both')}
                        className={`px-2 py-1 rounded-md cursor-pointer transition-colors ${
                          reminderPreview === 'both'
                            ? 'bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-teal-200'
                            : 'hover:text-slate-900 dark:hover:text-white'
                        }`}
                      >
                        قبل يوم وساعتين
                      </button>
                      <button
                        type="button"
                        onClick={() => setReminderPreview('hours')}
                        className={`px-2 py-1 rounded-md cursor-pointer transition-colors ${
                          reminderPreview === 'hours'
                            ? 'bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-teal-200'
                            : 'hover:text-slate-900 dark:hover:text-white'
                        }`}
                      >
                        قبل ساعتين
                      </button>
                    </div>
                  )}

                  {previewTab === 'wallpaper' && (
                    <div className="flex items-center gap-2">
                      {(Object.keys(WALLPAPER_THEMES) as WallpaperTheme[]).map(
                        (themeKey) => (
                          <button
                            key={themeKey}
                            type="button"
                            onClick={() => setWallpaperTheme(themeKey)}
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors cursor-pointer ${
                              wallpaperTheme === themeKey
                                ? 'bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-teal-200'
                                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                            }`}
                          >
                            <span
                              className={`w-3 h-3 rounded-full border ${WALLPAPER_THEMES[themeKey].swatch}`}
                              aria-hidden="true"
                            />
                            <span>
                              {themeKey === 'emerald'
                                ? activeThemeLabel
                                : WALLPAPER_THEMES[themeKey].label}
                            </span>
                          </button>
                        )
                      )}
                    </div>
                  )}
                </div>

                {/* Preview Canvas Body */}
                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-center">
                  {previewTab === 'week' && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-5 gap-2 text-center text-[11px] font-bold">
                        {DEMO_DAYS.map((day) => {
                          const isOff = day.code === activePlan.daysOff;
                          return (
                            <div
                              key={day.code}
                              className={`py-1.5 rounded-md ${
                                isOff
                                  ? 'bg-slate-100/70 dark:bg-slate-900 text-slate-400 dark:text-slate-500 border border-dashed border-slate-300 dark:border-slate-700'
                                  : 'bg-slate-200/60 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200'
                              }`}
                            >
                              {isOff ? `${day.label} (أوف)` : day.label}
                            </div>
                          );
                        })}
                      </div>

                      <div className="grid grid-cols-5 gap-2 items-start min-h-[156px]">
                        {DEMO_DAYS.map((day) => {
                          const isOff = day.code === activePlan.daysOff;
                          const dayBlocks = activePlan.blocks.filter(
                            (b) => b.day === day.code
                          );
                          if (isOff) {
                            return (
                              <div
                                key={day.code}
                                className="h-[144px] rounded-lg border border-dashed border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/30 flex items-center justify-center text-[11px] font-medium text-slate-400 dark:text-slate-500"
                              >
                                يوم إجازة
                              </div>
                            );
                          }
                          return (
                            <div key={day.code} className="space-y-2">
                              {dayBlocks.map((block) => {
                                const isSelected = selectedBlock.id === block.id;
                                return (
                                  <button
                                    key={block.id}
                                    type="button"
                                    onClick={() => setSelectedBlockId(block.id)}
                                    className={`w-full text-right rounded-lg border p-2 space-y-1 transition-transform duration-150 cursor-pointer hover:-translate-y-0.5 ${
                                      block.cardClass
                                    } ${
                                      isSelected
                                        ? 'ring-2 ring-teal-600/70 dark:ring-teal-400/70'
                                        : ''
                                    }`}
                                  >
                                    <div className="text-[11px] font-bold truncate">
                                      {block.title}
                                    </div>
                                    <div
                                      className={`text-[10px] font-semibold tabular-nums ${block.timeClass}`}
                                    >
                                      {block.time}
                                    </div>
                                  </button>
                                );
                              })}
                            </div>
                          );
                        })}
                      </div>

                      {/* Interactive Selected Course Inspector Bar */}
                      <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 min-w-0">
                          <span className="font-bold text-slate-900 dark:text-white">
                            {selectedBlock.title}
                          </span>
                          <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>
                          <span className="text-slate-600 dark:text-slate-400">
                            {selectedBlock.instructor}
                          </span>
                          <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>
                          <span className="text-emerald-700 dark:text-emerald-400 font-medium tabular-nums">
                            {selectedBlock.seats}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => void handleCopyDemoCrn(selectedBlock.crn)}
                          className="h-7 px-2.5 rounded-md border border-slate-200 dark:border-slate-700 hover:border-teal-500 text-[11px] font-mono font-bold text-teal-700 dark:text-teal-300 inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer tabular-nums"
                        >
                          {copiedDemoCrn === selectedBlock.crn ? (
                            <>
                              <Check className="w-3 h-3 text-emerald-600" />
                              <span>نُسخ {selectedBlock.crn}</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              <span>نسخ {selectedBlock.crn}</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  )}

                  {previewTab === 'finals' && (
                    <div className="space-y-3 max-w-md mx-auto w-full">
                      <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 pb-1">
                        <span className="font-bold text-slate-800 dark:text-slate-200">
                          مرتّبة بالأيام مع التاريخ الهجري
                        </span>
                        <span className="text-[11px] text-teal-700 dark:text-teal-300 font-semibold">
                          تذكير: {reminderPreview === 'both' ? 'يوم وساعتين' : 'ساعتين'}
                        </span>
                      </div>

                      {DEMO_FINALS.map((exam) => (
                        <div key={exam.crn} className="space-y-1.5">
                          <div className="flex items-center justify-between px-3 py-1 rounded-md bg-slate-200/70 dark:bg-slate-800/90 text-[11px] font-bold text-slate-800 dark:text-slate-200 tabular-nums">
                            <span>{exam.header}</span>
                            <span className="text-slate-500 dark:text-slate-400">
                              {exam.countdown}
                            </span>
                          </div>
                          <div
                            className={`rounded-xl border px-3.5 py-2.5 flex items-center justify-between gap-3 ${exam.cardClass}`}
                          >
                            <div className="space-y-1 min-w-0">
                              <div className="text-xs sm:text-sm font-extrabold truncate">
                                {exam.title}
                              </div>
                              <div
                                className={`flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] tabular-nums ${exam.metaClass}`}
                              >
                                <span>{exam.hijri}</span>
                                <span aria-hidden="true">·</span>
                                <span className="inline-flex items-center gap-1">
                                  <Clock className="w-3 h-3" />
                                  <span>{exam.time}</span>
                                </span>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => void handleCopyDemoCrn(exam.crn)}
                              className="h-7 px-2.5 rounded-md bg-white/15 hover:bg-white/25 text-[11px] font-mono font-bold text-white inline-flex items-center gap-1 shrink-0 cursor-pointer tabular-nums"
                            >
                              {copiedDemoCrn === exam.crn ? (
                                <Check className="w-3 h-3" />
                              ) : (
                                <Copy className="w-3 h-3" />
                              )}
                              <span>{exam.crn}</span>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {previewTab === 'wallpaper' && (
                    <div className="grid sm:grid-cols-12 gap-5 items-center">
                      <div className="sm:col-span-6 flex justify-center">
                        <div
                          className={`w-[210px] rounded-[28px] border-[5px] border-slate-800 dark:border-slate-700 p-3 shadow-lg transition-colors duration-200 ${wpStyle.bg}`}
                        >
                          {/* Safe Top Clock Area */}
                          <div className="text-center pt-2 pb-3 space-y-0.5">
                            <div className={`text-[10px] font-medium ${wpStyle.subtext}`}>
                              الأحد · 15 شعبان
                            </div>
                            <div className={`text-3xl font-extrabold leading-none tabular-nums ${wpStyle.clock}`}>
                              9:41
                            </div>
                          </div>

                          {/* Mini Timetable Grid */}
                          <div
                            className={`rounded-xl border p-2 space-y-1.5 ${wpStyle.surface} ${wpStyle.border}`}
                          >
                            <div className="grid grid-cols-4 gap-1 text-center text-[8px] font-bold">
                              {['ح', 'ن', 'ث', 'ر'].map((d) => (
                                <div
                                  key={d}
                                  className={`py-0.5 rounded ${wpStyle.cellHeader}`}
                                >
                                  {d}
                                </div>
                              ))}
                            </div>
                            <div className="grid grid-cols-4 gap-1 text-[7.5px] font-bold text-white tabular-nums">
                              <div className="rounded p-1 bg-indigo-600 text-center">
                                فقه 2
                                {wallpaperShowCrn && (
                                  <div className="opacity-80 font-mono text-[6.5px]">45123</div>
                                )}
                              </div>
                              <div className="rounded p-1 bg-sky-600 text-center">
                                قضاء
                                {wallpaperShowCrn && (
                                  <div className="opacity-80 font-mono text-[6.5px]">45210</div>
                                )}
                              </div>
                              <div className="rounded p-1 bg-rose-600 text-center">
                                إثبات
                                {wallpaperShowCrn && (
                                  <div className="opacity-80 font-mono text-[6.5px]">45288</div>
                                )}
                              </div>
                              <div className="rounded p-1 bg-emerald-600 text-center">
                                مرافعات
                                {wallpaperShowCrn && (
                                  <div className="opacity-80 font-mono text-[6.5px]">45189</div>
                                )}
                              </div>
                            </div>
                            {wallpaperShowFinals && (
                              <div
                                className={`pt-1.5 border-t ${wpStyle.border} text-[7.5px] flex items-center justify-between ${wpStyle.subtext} tabular-nums`}
                              >
                                <span className={`font-bold ${wpStyle.accentText}`}>
                                  أقرب اختبار
                                </span>
                                <span>26 ذو الحجة · 9:30 ص</span>
                              </div>
                            )}
                          </div>

                          <div className="mt-3 mx-auto w-14 h-1 rounded-full bg-slate-400/50" />
                        </div>
                      </div>

                      <div className="sm:col-span-6 space-y-4">
                        <div className="space-y-1">
                          <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                            خلفية شاشة قفل جاهزة بمقاس الجوال
                          </h3>
                          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                            مساحة علوية مخصصة للساعة والتاريخ حتى ما تتغطى محاضراتك، مع إمكانية التخصيص قبل التنزيل.
                          </p>
                        </div>

                        <div className="space-y-2">
                          <button
                            type="button"
                            onClick={() => setWallpaperShowFinals((v) => !v)}
                            className="w-full flex items-center justify-between px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-semibold cursor-pointer"
                          >
                            <span>إظهار الاختبارات النهائية</span>
                            <span
                              className={`text-[11px] font-bold ${
                                wallpaperShowFinals
                                  ? 'text-teal-700 dark:text-teal-400'
                                  : 'text-slate-400'
                              }`}
                            >
                              {wallpaperShowFinals ? 'مفعّل' : 'مخفي'}
                            </span>
                          </button>

                          <button
                            type="button"
                            onClick={() => setWallpaperShowCrn((v) => !v)}
                            className="w-full flex items-center justify-between px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-semibold cursor-pointer"
                          >
                            <span>إظهار أرقام الشعب داخل الحصص</span>
                            <span
                              className={`text-[11px] font-bold ${
                                wallpaperShowCrn
                                  ? 'text-teal-700 dark:text-teal-400'
                                  : 'text-slate-400'
                              }`}
                            >
                              {wallpaperShowCrn ? 'مفعّل' : 'مخفي'}
                            </span>
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Quiet Preview Footer */}
                <div className="px-4 py-2.5 border-t border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                  <span>
                    {previewTab === 'week'
                      ? `${activePlan.label} · 4 أيام دوام · ${activePlan.range} · اضغط على أي حصة لمعاينة التفاصيل`
                      : previewTab === 'finals'
                      ? 'جاهز للتصدير مباشرة إلى تقويم الآيفون وجوجل وأوتلوك'
                      : 'دقة عالية جاهزة للتحميل مباشرة كصورة خلفية أو جدول أفقي'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Asymmetric Bento Grid Capabilities */}
        <section
          id="features"
          className="max-w-[1280px] mx-auto px-4 sm:px-8 py-14 sm:py-16 space-y-8"
        >
          <div className="max-w-2xl space-y-2">
            <h2
              className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white"
              style={{ textWrap: 'balance' }}
            >
              كل ما تحتاجه وقت التسجيل في مكان واحد
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              أدوات عملية تختصر المقارنة اليدوية وترافقك من اختيار الشعب حتى آخر اختبار نهائي.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-4 sm:gap-5">
            {/* Wide Card 1 */}
            <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2.5 text-slate-900 dark:text-white">
                  <ShieldCheck className="w-5 h-5 text-teal-700 dark:text-teal-400 shrink-0" />
                  <h3 className="text-base sm:text-lg font-bold">
                    توليد بدون تعارض مع تبديل فوري للشعب
                  </h3>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl">
                  يستبعد المحرك تلقائياً أي تداخل في أوقات المحاضرات أو الاختبارات النهائية، ويتيح تحديد أيام الإجازة والدكاترة المفضلين واستبعاد الشعب المغلقة، مع زر «امتلأت» للانتقال فوراً للبديل المناسب.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
                <span className="inline-flex items-center gap-1.5">
                  <RefreshCw className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400" />
                  تبديل من داخل الجدول
                </span>
                <span aria-hidden="true">·</span>
                <span>منع اختبارين بنفس اليوم</span>
                <span aria-hidden="true">·</span>
                <span>حفظ الجداول المفضلة</span>
              </div>
            </div>

            {/* Narrow Card 2: AI Connect */}
            <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2.5 text-slate-900 dark:text-white">
                  <Link2 className="w-5 h-5 text-teal-700 dark:text-teal-400 shrink-0" />
                  <h3 className="text-base sm:text-lg font-bold">
                    ربط الذكاء الاصطناعي بحسابك
                  </h3>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  اربط خُطّة بتطبيق كلود أو شات جي بي تي الخاص بك ليقترح أنسب جدول ويعيد لك رابطاً يفتحه مباشرة، أو انسخ ملخص موادك لأي تطبيق بدون إعداد.
                </p>
              </div>
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={onOpenAiConnect ?? onEnterWorkspace}
                  className="text-xs font-bold text-teal-700 dark:text-teal-400 hover:underline inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>عرض خطوات الربط</span>
                  <ArrowLeft className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Narrow Card 3: Finals Calendar Export */}
            <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2.5 text-slate-900 dark:text-white">
                  <CalendarPlus className="w-5 h-5 text-teal-700 dark:text-teal-400 shrink-0" />
                  <h3 className="text-base sm:text-lg font-bold">
                    تصدير الاختبارات لتقويم الجوال
                  </h3>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  استعرض الاختبارات النهائية مرتّبة بالأيام مع التاريخ الهجري والعد التنازلي، وأضفها دفعة واحدة لتقويم الآيفون وجوجل مع تذكير قبل الاختبار بيوم أو ساعتين.
                </p>
              </div>
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    setPreviewTab('finals');
                    document
                      .getElementById('interactive-preview')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="text-xs font-bold text-teal-700 dark:text-teal-400 hover:underline inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>معاينة جدول الاختبارات</span>
                  <ArrowLeft className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Wide Card 4: Lock-Screen Wallpaper */}
            <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2.5 text-slate-900 dark:text-white">
                  <Smartphone className="w-5 h-5 text-teal-700 dark:text-teal-400 shrink-0" />
                  <h3 className="text-base sm:text-lg font-bold">
                    خلفية شاشة قفل أو جدول كامل بـ 3 ثيمات
                  </h3>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl">
                  صدّر جدولك كخلفية جوال عالية الدقة بمساحة مخصصة للساعة والتاريخ أو كصورة أفقية كاملة، واختر بين الثيم الفاتح والليلي والزمردي مع خيارات إظهار النهائي وأرقام الشعب.
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  {(Object.keys(WALLPAPER_THEMES) as WallpaperTheme[]).map(
                    (key) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => {
                          setWallpaperTheme(key);
                          setPreviewTab('wallpaper');
                          document
                            .getElementById('interactive-preview')
                            ?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-teal-700 dark:hover:text-teal-400 cursor-pointer"
                      >
                        <span
                          className={`w-3.5 h-3.5 rounded-full border ${WALLPAPER_THEMES[key].swatch}`}
                          aria-hidden="true"
                        />
                        <span>{WALLPAPER_THEMES[key].label}</span>
                      </button>
                    )
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setPreviewTab('wallpaper');
                    document
                      .getElementById('interactive-preview')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="text-xs font-bold text-teal-700 dark:text-teal-400 hover:underline inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <ImageDown className="w-3.5 h-3.5" />
                  <span>جرّب الثيمات في الأعلى</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* How it Works — Clean Editorial Sequence */}
        <section
          id="how-it-works"
          className="border-t border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-900/40"
        >
          <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-14 sm:py-16 space-y-8">
            <div className="max-w-2xl space-y-2">
              <h2
                className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white"
                style={{ textWrap: 'balance' }}
              >
                ثلاث خطوات وتكون جاهزاً للتسجيل
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6 sm:gap-10 border-t border-slate-200 dark:border-slate-800 pt-8">
              <div className="space-y-2">
                <div className="text-sm font-mono font-bold text-teal-700 dark:text-teal-400 tabular-nums">
                  01.
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  أضف مقرراتك
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  اختر موادك من {courseBankCount} مقرراً جاهزاً مع عرض أسماء المحاضرين وحالة المقاعد، أو استعن بموصل كلود وشات جي بي تي.
                </p>
              </div>

              <div className="space-y-2">
                <div className="text-sm font-mono font-bold text-teal-700 dark:text-teal-400 tabular-nums">
                  02.
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  اضبط وقتك وتفضيلاتك
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  حدد أيام الإجازة ونطاق الساعات والدكاترة المفضلين، واستبعد الشعب المغلقة وتعارض اختبارين في نفس اليوم.
                </p>
              </div>

              <div className="space-y-2">
                <div className="text-sm font-mono font-bold text-teal-700 dark:text-teal-400 tabular-nums">
                  03.
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  احفظ جدولك وتقويمك
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  انسخ أرقام الشعب لبانر، وحمّل جدولك كخلفية جوال بالثيم اللي يعجبك وأضف اختباراتك النهائية لتقويمك بضغطة زر.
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
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
                مجاني بالكامل · بدون تسجيل دخول
              </p>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                جاهز لترتيب جدولك الدراسي؟
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                تُحفظ اختياراتك ومقرراتك تلقائياً على جهازك للرجوع إليها في أي وقت.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={onStartFromBank}
                className="h-11 px-5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer transition-colors"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>اختيار المقررات ({courseBankCount})</span>
              </button>
              <button
                type="button"
                onClick={onStartWithDemo}
                className="h-11 px-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 text-sm font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors"
              >
                <span>تجربة مثال</span>
              </button>
              {isOwnerMode && (
                <button
                  type="button"
                  onClick={onStartFromBanner}
                  className="h-11 px-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer transition-colors"
                >
                  <UploadCloud className="w-4 h-4 text-teal-700 dark:text-teal-400" aria-hidden="true" />
                  <span>استيراد من بانر</span>
                </button>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-6 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-bold text-slate-800 dark:text-slate-200">
              خُطّة
            </span>
            <span aria-hidden="true">·</span>
            <span>منظم الجداول لطلاب كلية الشريعة</span>
            <span aria-hidden="true">·</span>
            <span>بياناتك محفوظة محلياً على متصفحك</span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <XAccountLink />
            <VersionBadge />
            <button
              type="button"
              onClick={onEnterWorkspace}
              className="font-semibold text-teal-700 dark:text-teal-400 hover:underline whitespace-nowrap cursor-pointer"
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
