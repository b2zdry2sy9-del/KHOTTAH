import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Ban,
  Bell,
  BookOpen,
  CalendarOff,
  CalendarPlus,
  Check,
  ChevronDown,
  Clock,
  Copy,
  HelpCircle,
  ImageDown,
  Link2,
  Lock,
  Plus,
  RefreshCw,
  RotateCcw,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  UploadCloud,
  Users,
  X,
} from 'lucide-react';
import { KhuttaLogo } from './KhuttaLogo';
import { PWAInstallButton } from './PWAInstallButton';
import { ThemeSwitcher } from './ThemeSwitcher';
import { VersionBadge } from './VersionBadge';
import { XAccountLink } from './XAccountLink';
import { DATA_LAST_UPDATED_LABEL } from '../version';
import { APP_THEMES, getAppTheme, type AppThemeId } from '../themes';
import {
  COLLEGE_LABEL_BY_ID,
  COLLEGES,
  DEPARTMENT_LABEL_BY_ID,
  resolveCourseTaxonomy,
} from '../data/courseTaxonomy';
import {
  filterCoursesByCampus,
  formatDaysRemaining,
  formatHijriDate,
  getCourseKey,
  getDaysUntilExam,
  normalizeArabicName,
} from '../utils/scheduleEngine';
import type { BankCourse, CampusType } from '../types/schedule';

interface WelcomePageProps {
  courseBank?: BankCourse[];
  courseBankCount: number;
  totalSectionsCount: number;
  campus?: CampusType;
  onChangeCampus?: (campus: CampusType) => void;
  darkMode: boolean;
  accentTheme: AppThemeId;
  isOwnerMode?: boolean;
  onToggleDarkMode: () => void;
  onChangeAccentTheme: (theme: AppThemeId) => void;
  onStartFromBank: () => void;
  onStartFromBanner: () => void;
  onStartWithDemo: () => void;
  onEnterWorkspace: () => void;
  onOpenInstructors?: () => void;
  onSelectInstructor?: (instructorKey: string) => void;
  onSelectCourse?: (bankCourse: BankCourse) => void;
  onOpenGuide?: () => void;
  onOpenAiConnect?: () => void;
  onOpenOwnerUnlock?: () => void;
}

type PreviewTab = 'week' | 'finals' | 'wallpaper';
type WallpaperTheme = 'light' | 'dark' | 'accent';
type DemoPlan = 'early' | 'compact';
type DemoDayCode = 'U' | 'M' | 'T' | 'W' | 'R';

interface DemoCourseBlock {
  id: string;
  title: string;
  code: string;
  crn: string;
  instructor: string;
  seats: string;
  time: string;
  day: DemoDayCode;
  cardClass: string;
  timeClass: string;
}

interface DemoAltSection {
  crn: string;
  instructor: string;
  seats: string;
  time: string;
}

interface DemoFinalItem {
  isoDate: string;
  weekdayLabel: string;
  gregorianLabel: string;
  title: string;
  time: string;
  crn: string;
  cardClass: string;
  metaClass: string;
  copyClass: string;
}

const DEMO_DAYS: { code: DemoDayCode; label: string }[] = [
  { code: 'U', label: 'الأحد' },
  { code: 'M', label: 'الاثنين' },
  { code: 'T', label: 'الثلاثاء' },
  { code: 'W', label: 'الأربعاء' },
  { code: 'R', label: 'الخميس' },
];

const DEMO_ALTERNATIVES: Record<string, DemoAltSection[]> = {
  '1451': [
    {
      crn: '45139',
      instructor: 'د. عبدالعزيز الجبر',
      seats: '12 مقعداً متاحاً',
      time: '9:00 – 10:50 ص',
    },
    {
      crn: '45147',
      instructor: 'د. إبراهيم المنيف',
      seats: '6 مقاعد متاحة',
      time: '11:00 – 12:50 م',
    },
  ],
  '1457': [
    {
      crn: '45201',
      instructor: 'د. سعد الحربي',
      seats: '16 مقعداً متاحاً',
      time: '10:30 – 12:20 م',
    },
    {
      crn: '45208',
      instructor: 'د. عبدالرحمن العجلان',
      seats: '8 مقاعد متاحة',
      time: '1:00 – 2:50 م',
    },
  ],
  '1356': [
    {
      crn: '45225',
      instructor: 'د. يوسف العتيبي',
      seats: '20 مقعداً متاحاً',
      time: '9:30 – 11:20 ص',
    },
    {
      crn: '45232',
      instructor: 'د. صالح الغامدي',
      seats: '10 مقاعد متاحة',
      time: '11:30 – 1:20 م',
    },
  ],
  '1352': [
    {
      crn: '45261',
      instructor: 'د. عمر الشهري',
      seats: '14 مقعداً متاحاً',
      time: '12:00 – 1:50 م',
    },
  ],
  '1458': [
    {
      crn: '45302',
      instructor: 'د. ماجد القحطاني',
      seats: '13 مقعداً متاحاً',
      time: '8:30 – 10:20 ص',
    },
  ],
};

const DEMO_PLANS: Record<
  DemoPlan,
  { label: string; range: string; daysOff: DemoDayCode; blocks: DemoCourseBlock[] }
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
        seats: '14 مقعداً متاحاً',
        time: '8:00 – 9:50 ص',
        day: 'U',
        cardClass:
          'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-200 dark:border-indigo-800/80 text-indigo-950 dark:text-indigo-100',
        timeClass: 'text-indigo-700 dark:text-indigo-300',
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
        cardClass:
          'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-800/80 text-emerald-950 dark:text-emerald-100',
        timeClass: 'text-emerald-700 dark:text-emerald-300',
      },
      {
        id: 'm1',
        title: 'فقه القضاء',
        code: '1356',
        crn: '45210',
        instructor: 'د. خالد المطيري',
        seats: '18 مقعداً متاحاً',
        time: '8:00 – 9:50 ص',
        day: 'M',
        cardClass:
          'bg-sky-50 dark:bg-sky-950/60 border-sky-200 dark:border-sky-800/80 text-sky-950 dark:text-sky-100',
        timeClass: 'text-sky-700 dark:text-sky-300',
      },
      {
        id: 'm2',
        title: 'القانون الدولي',
        code: '1352',
        crn: '45244',
        instructor: 'د. ناصر الدوسري',
        seats: '22 مقعداً متاحاً',
        time: '10:00 – 11:50 ص',
        day: 'M',
        cardClass:
          'bg-amber-50 dark:bg-amber-950/60 border-amber-200 dark:border-amber-800/80 text-amber-950 dark:text-amber-100',
        timeClass: 'text-amber-700 dark:text-amber-300',
      },
      {
        id: 't1',
        title: 'فقه الأسرة 2',
        code: '1451',
        crn: '45123',
        instructor: 'د. عبدالله السديس',
        seats: '14 مقعداً متاحاً',
        time: '8:00 – 9:50 ص',
        day: 'T',
        cardClass:
          'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-200 dark:border-indigo-800/80 text-indigo-950 dark:text-indigo-100',
        timeClass: 'text-indigo-700 dark:text-indigo-300',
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
        cardClass:
          'bg-rose-50 dark:bg-rose-950/60 border-rose-200 dark:border-rose-800/80 text-rose-950 dark:text-rose-100',
        timeClass: 'text-rose-700 dark:text-rose-300',
      },
      {
        id: 'w1',
        title: 'فقه القضاء',
        code: '1356',
        crn: '45210',
        instructor: 'د. خالد المطيري',
        seats: '18 مقعداً متاحاً',
        time: '8:00 – 9:50 ص',
        day: 'W',
        cardClass:
          'bg-sky-50 dark:bg-sky-950/60 border-sky-200 dark:border-sky-800/80 text-sky-950 dark:text-sky-100',
        timeClass: 'text-sky-700 dark:text-sky-300',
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
        cardClass:
          'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-800/80 text-emerald-950 dark:text-emerald-100',
        timeClass: 'text-emerald-700 dark:text-emerald-300',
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
        seats: '11 مقعداً متاحاً',
        time: '9:00 – 10:50 ص',
        day: 'U',
        cardClass:
          'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-200 dark:border-indigo-800/80 text-indigo-950 dark:text-indigo-100',
        timeClass: 'text-indigo-700 dark:text-indigo-300',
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
        cardClass:
          'bg-rose-50 dark:bg-rose-950/60 border-rose-200 dark:border-rose-800/80 text-rose-950 dark:text-rose-100',
        timeClass: 'text-rose-700 dark:text-rose-300',
      },
      {
        id: 'cm1',
        title: 'فقه القضاء',
        code: '1356',
        crn: '45218',
        instructor: 'د. خالد المطيري',
        seats: '15 مقعداً متاحاً',
        time: '9:00 – 10:50 ص',
        day: 'M',
        cardClass:
          'bg-sky-50 dark:bg-sky-950/60 border-sky-200 dark:border-sky-800/80 text-sky-950 dark:text-sky-100',
        timeClass: 'text-sky-700 dark:text-sky-300',
      },
      {
        id: 'cm2',
        title: 'القانون الدولي',
        code: '1352',
        crn: '45250',
        instructor: 'د. ناصر الدوسري',
        seats: '19 مقعداً متاحاً',
        time: '11:00 – 12:50 م',
        day: 'M',
        cardClass:
          'bg-amber-50 dark:bg-amber-950/60 border-amber-200 dark:border-amber-800/80 text-amber-950 dark:text-amber-100',
        timeClass: 'text-amber-700 dark:text-amber-300',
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
        cardClass:
          'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-800/80 text-emerald-950 dark:text-emerald-100',
        timeClass: 'text-emerald-700 dark:text-emerald-300',
      },
      {
        id: 'cr1',
        title: 'فقه الأسرة 2',
        code: '1451',
        crn: '45131',
        instructor: 'د. فهد الشمري',
        seats: '11 مقعداً متاحاً',
        time: '9:00 – 10:50 ص',
        day: 'R',
        cardClass:
          'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-200 dark:border-indigo-800/80 text-indigo-950 dark:text-indigo-100',
        timeClass: 'text-indigo-700 dark:text-indigo-300',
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
        cardClass:
          'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-800/80 text-emerald-950 dark:text-emerald-100',
        timeClass: 'text-emerald-700 dark:text-emerald-300',
      },
    ],
  },
};

const DEMO_FINALS: DemoFinalItem[] = [
  {
    isoDate: '2027-06-01',
    weekdayLabel: 'الثلاثاء',
    gregorianLabel: '1 يونيو',
    title: 'أساسيات الذكاء الاصطناعي',
    time: '9:30 ص – 11:00 ص',
    crn: '10838',
    cardClass:
      'bg-lime-50 dark:bg-lime-950/60 border-lime-300 dark:border-lime-600/70 text-lime-950 dark:text-lime-50',
    metaClass: 'text-lime-800 dark:text-lime-200/90',
    copyClass:
      'bg-lime-100 hover:bg-lime-200 text-lime-900 dark:bg-white/15 dark:hover:bg-white/25 dark:text-white',
  },
  {
    isoDate: '2027-06-06',
    weekdayLabel: 'الأحد',
    gregorianLabel: '6 يونيو',
    title: 'نظام الإثبات والتنفيذ',
    time: '10:30 ص – 12:30 م',
    crn: '45288',
    cardClass:
      'bg-sky-50 dark:bg-sky-950/60 border-sky-300 dark:border-sky-600/70 text-sky-950 dark:text-sky-50',
    metaClass: 'text-sky-800 dark:text-sky-200/90',
    copyClass:
      'bg-sky-100 hover:bg-sky-200 text-sky-900 dark:bg-white/15 dark:hover:bg-white/25 dark:text-white',
  },
  {
    isoDate: '2027-06-07',
    weekdayLabel: 'الاثنين',
    gregorianLabel: '7 يونيو',
    title: 'القانون الدولي',
    time: '8:00 ص – 10:00 ص',
    crn: '45244',
    cardClass:
      'bg-amber-50 dark:bg-amber-950/60 border-amber-300 dark:border-amber-600/70 text-amber-950 dark:text-amber-50',
    metaClass: 'text-amber-800 dark:text-amber-200/90',
    copyClass:
      'bg-amber-100 hover:bg-amber-200 text-amber-900 dark:bg-white/15 dark:hover:bg-white/25 dark:text-white',
  },
];

const THEME_SWATCH_GRADIENT: Record<AppThemeId, string> = {
  teal: 'bg-linear-to-br from-[#0D9488] to-[#0F766E]',
  navy: 'bg-linear-to-br from-[#2563EB] to-[#1E40AF]',
  violet: 'bg-linear-to-br from-[#7C3AED] to-[#5B21B6]',
  burgundy: 'bg-linear-to-br from-[#BE123C] to-[#881337]',
  stone: 'bg-linear-to-br from-[#57534E] to-[#292524]',
};

const WALLPAPER_STYLES: Record<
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
  accent: {
    label: 'ثيمك',
    swatch: 'bg-teal-700 border-amber-300',
    bg: 'bg-teal-50',
    clock: 'text-teal-950',
    subtext: 'text-teal-800/80',
    surface: 'bg-white',
    border: 'border-teal-200',
    cellHeader: 'bg-teal-700 text-white',
    accentText: 'text-teal-800',
  },
};

function getTodayHijriShort(): string {
  const now = new Date();
  let weekday = '';
  try {
    weekday = new Intl.DateTimeFormat('ar-SA', { weekday: 'long' }).format(now);
  } catch {
    weekday = '';
  }
  const iso = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
    now.getDate()
  ).padStart(2, '0')}`;
  const hijriFull = formatHijriDate(iso);
  const hijriCompact = hijriFull.replace(/\s+\d{4}\s*هـ?$/, '').trim();
  if (weekday && hijriCompact) return `${weekday} · ${hijriCompact}`;
  return hijriFull || weekday || 'تقويم اليوم';
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function useCountUp(target: number, durationMs = 620): number {
  const [value, setValue] = useState<number>(() =>
    prefersReducedMotion() ? target : 0
  );

  useEffect(() => {
    if (target <= 0 || prefersReducedMotion()) {
      setValue(target);
      return;
    }
    let rafId = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target, durationMs]);

  return value;
}

function useScrollReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState<boolean>(() => prefersReducedMotion());

  useEffect(() => {
    const el = ref.current;
    if (!el || visible) return;
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [visible]);

  return { ref, visible };
}

const PREVIEW_TABS: { id: PreviewTab; label: string }[] = [
  { id: 'week', label: 'الجدول الأسبوعي' },
  { id: 'finals', label: 'الاختبارات النهائية' },
  { id: 'wallpaper', label: 'خلفية الجوال' },
];

const FAQ_ITEMS: { question: string; answer: string }[] = [
  {
    question: 'هل البيانات في خُطّة رسمية ومعتمدة للتسجيل؟',
    answer:
      'لا. خُطّة أداة مساعدة لتنظيم الجدول وترتيب الخيارات فقط، وقد تتغيّر المواعيد أو المقاعد أو أسماء المحاضرين في أي وقت. المرجع الرسمي والمعتمد للتسجيل هو نظام الجامعة (بانر) وحده.',
  },
  {
    question: 'لماذا لا يظهر اسم المحاضر في بعض الشعب؟',
    answer:
      'لأن بعض الشعب لم يُنشر اسم مدرّسها بعد في بيانات النظام عند آخر تحديث. يمكنك استخدام خيار «بمحاضر فقط» في قائمة الشعب، كما يعرض الموقع أحياناً توقعاً غير رسمي مميزاً بوضوح عند توفر سجل سابق.',
  },
  {
    question: 'كيف يعمل سجل التدريس السابق والتوقع غير الرسمي؟',
    answer:
      'يعتمدان على بيانات آخر فصلين دراسيين لتقريب الصورة ومعرفة المقررات التي سبق لكل محاضر تدريسها؛ وهما للاستئناس فقط ولا يُضمن تطابقهما مع الإسناد الفعلي هذا الفصل.',
  },
  {
    question: 'أين تُحفظ جداولي وملاحظاتي، وكيف أفتحها على جهاز آخر؟',
    answer:
      'لا يتطلب الموقع إنشاء حساب أو تسجيل دخول؛ تُحفظ جداولك المفضلة وتقدّمك في الخطة الدراسية وملاحظاتك الخاصة على المحاضرين محلياً على جهازك فقط. لمشاركة جدول مع زميل أو فتحه من جهاز آخر، استخدم زر «رابط» داخل شريط الجداول أو تصدير النسخة الاحتياطية.',
  },
];

export const WelcomePage: React.FC<WelcomePageProps> = ({
  courseBank,
  courseBankCount,
  totalSectionsCount,
  campus,
  onChangeCampus,
  darkMode,
  accentTheme,
  isOwnerMode = false,
  onToggleDarkMode,
  onChangeAccentTheme,
  onStartFromBank,
  onStartFromBanner,
  onStartWithDemo,
  onEnterWorkspace,
  onOpenInstructors,
  onSelectInstructor,
  onSelectCourse,
  onOpenGuide,
  onOpenAiConnect,
  onOpenOwnerUnlock,
}) => {
  const activeTheme = getAppTheme(accentTheme);
  const [previewTab, setPreviewTab] = useState<PreviewTab>('week');
  const [demoPlan, setDemoPlan] = useState<DemoPlan>('early');
  const [mobileDay, setMobileDay] = useState<DemoDayCode>('U');
  const [selectedBlockId, setSelectedBlockId] = useState<string>('u1');
  const [copiedDemoCrn, setCopiedDemoCrn] = useState<string | null>(null);
  // Swap simulation state: maps course code -> alt index (undefined = default)
  const [swapIndexByCode, setSwapIndexByCode] = useState<Record<string, number>>({});
  const [lastSwapCode, setLastSwapCode] = useState<string | null>(null);
  const [swapNotice, setSwapNotice] = useState<string | null>(null);
  const [swapAnimKey, setSwapAnimKey] = useState(0);

  // Wallpaper personalization & tilt
  const [wallpaperTheme, setWallpaperTheme] = useState<WallpaperTheme>('accent');
  const [wallpaperShowFinals, setWallpaperShowFinals] = useState(true);
  const [wallpaperShowCrn, setWallpaperShowCrn] = useState(false);
  const [wallpaperStudentName, setWallpaperStudentName] = useState('');
  const [phoneTilt, setPhoneTilt] = useState({ rx: 0, ry: 0 });
  const [reminderPreview, setReminderPreview] = useState<'both' | 'hours'>('both');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Quick live search across real courses & instructors
  const [quickQuery, setQuickQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const searchWrapRef = useRef<HTMLDivElement | null>(null);

  // Sliding segmented tab indicator measurement (RTL-safe)
  const tabsTrackRef = useRef<HTMLDivElement | null>(null);
  const tabBtnRefs = useRef<Partial<Record<PreviewTab, HTMLButtonElement | null>>>({});
  const [tabIndicator, setTabIndicator] = useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 0,
    ready: false,
  });

  useEffect(() => {
    const measure = () => {
      const track = tabsTrackRef.current;
      const btn = tabBtnRefs.current[previewTab];
      if (!track || !btn) return;
      const trackRect = track.getBoundingClientRect();
      const btnRect = btn.getBoundingClientRect();
      setTabIndicator({
        left: btnRect.left - trackRect.left,
        width: btnRect.width,
        ready: true,
      });
    };
    measure();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(measure);
    if (tabsTrackRef.current) ro.observe(tabsTrackRef.current);
    return () => ro.disconnect();
  }, [previewTab]);

  // Close search dropdown on outside click
  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (
        searchWrapRef.current &&
        !searchWrapRef.current.contains(e.target as Node)
      ) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  // Scroll reveal sections
  const featuresReveal = useScrollReveal<HTMLElement>();
  const stepsReveal = useScrollReveal<HTMLElement>();

  // Resolve active plan blocks with any interactive swaps applied
  const activePlan = DEMO_PLANS[demoPlan];
  const resolvedBlocks = useMemo<DemoCourseBlock[]>(() => {
    return activePlan.blocks.map((block) => {
      const altIdx = swapIndexByCode[block.code];
      const alts = DEMO_ALTERNATIVES[block.code];
      if (altIdx === undefined || !alts || !alts[altIdx]) return block;
      const alt = alts[altIdx];
      return {
        ...block,
        crn: alt.crn,
        instructor: alt.instructor,
        seats: alt.seats,
        time: alt.time,
      };
    });
  }, [activePlan, swapIndexByCode]);

  const selectedBlock = useMemo(
    () =>
      resolvedBlocks.find((b) => b.id === selectedBlockId) ?? resolvedBlocks[0],
    [resolvedBlocks, selectedBlockId]
  );

  const selectedHasAlts = Boolean(DEMO_ALTERNATIVES[selectedBlock.code]?.length);
  const hasAnySwaps = Object.keys(swapIndexByCode).length > 0;
  const wpStyle = WALLPAPER_STYLES[wallpaperTheme];

  // Dynamic live stats & searchable index across all colleges and instructors
  const liveData = useMemo(() => {
    const rawCourses = courseBank ?? [];
    const courses = campus ? filterCoursesByCampus(rawCourses, campus) : rawCourses;
    const collegeMap = new Map<string, { courses: number; sections: number }>();
    const instructorMap = new Map<
      string,
      {
        key: string;
        name: string;
        normName: string;
        collegeLabel: string;
        sectionsCount: number;
      }
    >();
    const searchableCourses: {
      key: string;
      course: BankCourse;
      normTitle: string;
      normCode: string;
      collegeLabel: string;
      departmentLabel: string;
      sectionsCount: number;
    }[] = [];

    for (const c of courses) {
      const { college, department } = resolveCourseTaxonomy(c);
      const collegeLabel = COLLEGE_LABEL_BY_ID[college];
      const departmentLabel = DEPARTMENT_LABEL_BY_ID[department];

      const existing = collegeMap.get(college) ?? { courses: 0, sections: 0 };
      existing.courses += 1;
      existing.sections += c.sections.length;
      collegeMap.set(college, existing);

      searchableCourses.push({
        key: getCourseKey(c),
        course: c,
        normTitle: normalizeArabicName(`${c.title} ${collegeLabel} ${departmentLabel}`),
        normCode: c.code.toLowerCase(),
        collegeLabel,
        departmentLabel,
        sectionsCount: c.sections.length,
      });

      for (const s of c.sections) {
        const rawName = (s.instructor || '').trim();
        if (!rawName) continue;
        const norm = normalizeArabicName(rawName);
        if (!norm) continue;
        const rec = instructorMap.get(norm);
        if (rec) {
          rec.sectionsCount += 1;
        } else {
          instructorMap.set(norm, {
            key: norm,
            name: rawName,
            normName: norm,
            collegeLabel,
            sectionsCount: 1,
          });
        }
      }
    }

    const collegeSummaries = COLLEGES.map((col) => {
      const stats = collegeMap.get(col.id) ?? { courses: 0, sections: 0 };
      return {
        id: col.id,
        label: col.label,
        departmentCount: col.departments.length,
        courses: stats.courses,
        sections: stats.sections,
      };
    }).filter((col) => col.courses > 0);

    return {
      colleges: collegeSummaries,
      instructors: Array.from(instructorMap.values()),
      instructorsCount: instructorMap.size,
      searchableCourses,
    };
  }, [courseBank, campus]);

  // Smooth fast count-up values
  const animColleges = useCountUp(liveData.colleges.length, 480);
  const animCourses = useCountUp(courseBankCount, 640);
  const animSections = useCountUp(totalSectionsCount, 760);
  const animInstructors = useCountUp(liveData.instructorsCount, 680);

  // Quick search results
  const quickResults = useMemo(() => {
    const trimmed = quickQuery.trim();
    if (!trimmed) return { courses: [], instructors: [] };
    const normQ = normalizeArabicName(trimmed);
    const lowerQ = trimmed.toLowerCase();

    const matchedCourses = liveData.searchableCourses
      .filter(
        (c) =>
          (normQ && c.normTitle.includes(normQ)) || c.normCode.includes(lowerQ)
      )
      .slice(0, 4);

    const matchedInstructors = liveData.instructors
      .filter((i) => normQ && i.normName.includes(normQ))
      .slice(0, 4);

    return { courses: matchedCourses, instructors: matchedInstructors };
  }, [quickQuery, liveData]);

  // Live Hijri dates & exam countdowns for the preview
  const liveFinals = useMemo(
    () =>
      DEMO_FINALS.map((exam) => {
        const hijri = formatHijriDate(exam.isoDate);
        const days = getDaysUntilExam(exam.isoDate);
        return {
          ...exam,
          hijri,
          countdown: days !== null ? formatDaysRemaining(days) : exam.gregorianLabel,
        };
      }),
    []
  );

  const todayHijriLabel = useMemo(() => getTodayHijriShort(), []);
  const nearestExamHijri = useMemo(() => {
    const first = liveFinals[0];
    if (!first?.hijri) return '1 يونيو';
    return first.hijri.replace(/\s+\d{4}\s*هـ?$/, '').trim();
  }, [liveFinals]);

  const handleCopyDemoCrn = async (crn: string) => {
    try {
      await navigator.clipboard.writeText(crn);
    } catch {
      // clipboard unavailable in restricted frames — still show confirmation feedback
    }
    setCopiedDemoCrn(crn);
    setTimeout(() => setCopiedDemoCrn((prev) => (prev === crn ? null : prev)), 1600);
  };

  const handleSimulateFull = () => {
    const code = selectedBlock.code;
    const alts = DEMO_ALTERNATIVES[code];
    if (!alts || alts.length === 0) return;

    const currentIdx = swapIndexByCode[code];
    const nextIdx =
      currentIdx === undefined
        ? 0
        : currentIdx + 1 < alts.length
        ? currentIdx + 1
        : undefined;

    setSwapIndexByCode((prev) => {
      const copy = { ...prev };
      if (nextIdx === undefined) {
        delete copy[code];
      } else {
        copy[code] = nextIdx;
      }
      return copy;
    });

    setLastSwapCode(code);
    setSwapAnimKey((k) => k + 1);

    if (nextIdx === undefined) {
      const base = activePlan.blocks.find((b) => b.code === code);
      setSwapNotice(
        base ? `أُعيدت الشعبة الأصلية لمقرر ${base.title} (${base.crn})` : null
      );
    } else {
      const picked = alts[nextIdx];
      setSwapNotice(
        `تم التبديل تلقائياً إلى بديل متاح: ${picked.instructor} · شعبة ${picked.crn}`
      );
    }
  };

  const handleResetSwaps = () => {
    setSwapIndexByCode({});
    setLastSwapCode(null);
    setSwapNotice(null);
  };

  const handleSwitchPlan = (plan: DemoPlan) => {
    setDemoPlan(plan);
    setSelectedBlockId(DEMO_PLANS[plan].blocks[0].id);
    setSwapIndexByCode({});
    setLastSwapCode(null);
    setSwapNotice(null);
    if (mobileDay === DEMO_PLANS[plan].daysOff) {
      setMobileDay('U');
    }
  };

  const handleSelectBlock = (block: DemoCourseBlock) => {
    setSelectedBlockId(block.id);
    setMobileDay(block.day);
  };

  const activeMobileBlocks = useMemo(
    () => resolvedBlocks.filter((b) => b.day === mobileDay),
    [resolvedBlocks, mobileDay]
  );

  const handlePhonePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || prefersReducedMotion()) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setPhoneTilt({ rx: -y * 8, ry: x * 10 });
  };

  const resetPhoneTilt = () => setPhoneTilt({ rx: 0, ry: 0 });

  const trimmedName = wallpaperStudentName.trim();
  const hasSearchQuery = quickQuery.trim().length > 0;
  const showSearchDropdown = searchFocused && hasSearchQuery;
  const totalQuickMatches =
    quickResults.courses.length + quickResults.instructors.length;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      {/* Top Bar — Clean 3-Zone Contract */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/95 dark:bg-slate-950/95 backdrop-blur-xs">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-2 sm:gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer group"
          >
            <KhuttaLogo className="w-8 h-8 rounded-lg shadow-xs group-hover:scale-[1.04] transition-transform" />
            <span className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              خُطّة
            </span>
          </button>

          {/* Zone 2: Concise Text Nav Links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-slate-600 dark:text-slate-400">
            <a
              href="#interactive-preview"
              className="hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              المعاينة
            </a>
            {liveData.colleges.length > 0 && (
              <a
                href="#colleges"
                className="hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                الكليات
              </a>
            )}
            <a
              href="#features"
              className="hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              المزايا
            </a>
            <a
              href="#how-it-works"
              className="hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              كيف تعمل
            </a>
            <a
              href="#faq"
              className="hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              الأسئلة
            </a>
          </nav>

          {/* Zone 3: Compact Utilities + Single Primary Action */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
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
              <span className="sm:hidden">ابدأ</span>
              <span className="hidden sm:inline">ابدأ بناء جدولك</span>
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
          <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-9 sm:py-12 lg:py-14 grid lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Right Column: Value Proposition & Focused Actions */}
            <div className="lg:col-span-5 flex flex-col justify-center space-y-5 text-right">
              <p className="text-xs sm:text-sm font-semibold text-teal-700 dark:text-teal-400">
                منظم الجداول الجامعية
              </p>

              <h1
                className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.24]"
                style={{ textWrap: 'balance' }}
              >
                رتّب جدولك بدقة، واحفظه كخلفية جوال وتقويم اختبارات جاهز
              </h1>

              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-[1.8]">
                اختر مقرراتك من خمس كليات مصنّفة بالأقسام، وتجنّب تعارض المحاضرات والاختبارات النهائية تلقائياً، وتصفّح جداول المحاضرين مع حفظها كصورة عالية الدقة أو تصدير اختباراتك إلى تقويم جوالك.
              </p>

              {/* Clear CTA Hierarchy: 1 Primary + 1 Secondary */}
              <div className="space-y-3 pt-1">
                {campus && onChangeCampus && (
                  <div className="flex items-center gap-2.5">
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      الفرع:
                    </span>
                    <div
                      role="group"
                      aria-label="اختيار الفرع"
                      className="inline-flex items-center p-1 rounded-lg bg-slate-100 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80"
                    >
                      {(
                        [
                          { id: 'male' as const, label: 'الطلاب' },
                          { id: 'female' as const, label: 'الطالبات' },
                        ]
                      ).map((opt) => {
                        const active = campus === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => onChangeCampus(opt.id)}
                            className={`h-8 px-4 rounded-md text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                              active
                                ? 'bg-teal-700 text-white shadow-xs'
                                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={onStartFromBank}
                    className="h-11 px-5 rounded-lg bg-teal-700 hover:bg-teal-800 active:scale-[0.98] text-white text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-all cursor-pointer"
                  >
                    <Plus className="w-4 h-4" aria-hidden="true" />
                    <span>اختر مقرراتك الآن</span>
                  </button>

                  {onOpenInstructors ? (
                    <button
                      type="button"
                      onClick={onOpenInstructors}
                      className="h-11 px-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 active:scale-[0.98] text-sm font-semibold text-slate-800 dark:text-slate-100 inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-all cursor-pointer"
                    >
                      <Users className="w-4 h-4 text-teal-700 dark:text-teal-400" aria-hidden="true" />
                      <span>جداول المحاضرين</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={onStartWithDemo}
                      className="h-11 px-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 active:scale-[0.98] text-sm font-semibold text-slate-800 dark:text-slate-100 inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-all cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4 text-teal-700 dark:text-teal-400" aria-hidden="true" />
                      <span>تجربة مثال جاهز</span>
                    </button>
                  )}
                </div>

                {/* Quiet secondary links */}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-400">
                  <button
                    type="button"
                    onClick={onStartWithDemo}
                    className="hover:text-teal-700 dark:hover:text-teal-400 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400" aria-hidden="true" />
                    <span>تجربة مثال جاهز</span>
                  </button>

                  {onOpenAiConnect && (
                    <button
                      type="button"
                      onClick={onOpenAiConnect}
                      className="hover:text-teal-700 dark:hover:text-teal-400 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Link2 className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400" aria-hidden="true" />
                      <span>ربط الذكاء الاصطناعي</span>
                    </button>
                  )}

                  {isOwnerMode && (
                    <button
                      type="button"
                      onClick={onStartFromBanner}
                      className="hover:text-teal-700 dark:hover:text-teal-400 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <UploadCloud className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400" aria-hidden="true" />
                      <span>استيراد من بانر</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Unboxed Animated Factual Metadata */}
              <div className="pt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                {liveData.colleges.length > 0 && (
                  <>
                    <span>{animColleges} كليات</span>
                    <span aria-hidden="true">·</span>
                  </>
                )}
                <span>{animCourses} مقرراً</span>
                <span aria-hidden="true">·</span>
                <span>{animSections} شعبة</span>
                {liveData.instructorsCount > 0 && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{animInstructors} محاضراً</span>
                  </>
                )}
                <span aria-hidden="true">·</span>
                <span>بدون تسجيل دخول</span>
              </div>
            </div>

            {/* Left Column: Interactive 3-Mode Live Preview */}
            <div className="lg:col-span-7 flex items-stretch">
              <div
                aria-label="معاينة تفاعلية لمزايا منصة خُطّة"
                className="w-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 flex flex-col justify-between overflow-hidden"
              >
                {/* Segmented Mode Switcher with Smooth Sliding Indicator */}
                <div className="px-3 sm:px-4 py-3 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-wrap items-center justify-between gap-2.5">
                  <div
                    ref={tabsTrackRef}
                    role="tablist"
                    aria-label="أوضاع المعاينة"
                    className="relative inline-flex items-center p-1 rounded-lg bg-slate-100 dark:bg-slate-800/80 max-w-full overflow-x-auto"
                  >
                    {tabIndicator.ready && (
                      <span
                        aria-hidden="true"
                        className="absolute top-1 bottom-1 rounded-md bg-white dark:bg-slate-900 shadow-xs transition-[transform,width] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-none"
                        style={{
                          left: 0,
                          width: `${tabIndicator.width}px`,
                          transform: `translateX(${tabIndicator.left}px)`,
                        }}
                      />
                    )}
                    {PREVIEW_TABS.map((tab) => {
                      const isActive = previewTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          ref={(el) => {
                            tabBtnRefs.current[tab.id] = el;
                          }}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => setPreviewTab(tab.id)}
                          className={`relative z-10 px-2.5 sm:px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                            isActive
                              ? 'text-teal-800 dark:text-teal-300'
                              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                          }`}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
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
                        خطة مبكرة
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
                        أقل أيام
                      </button>
                    </div>
                  )}

                  {previewTab === 'finals' && (
                    <div className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                      <Bell className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400 shrink-0" />
                      <button
                        type="button"
                        onClick={() => setReminderPreview('both')}
                        className={`px-2 py-1 rounded-md whitespace-nowrap cursor-pointer transition-colors ${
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
                        className={`px-2 py-1 rounded-md whitespace-nowrap cursor-pointer transition-colors ${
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
                    <div className="flex items-center gap-1.5">
                      {(Object.keys(WALLPAPER_STYLES) as WallpaperTheme[]).map(
                        (themeKey) => (
                          <button
                            key={themeKey}
                            type="button"
                            onClick={() => setWallpaperTheme(themeKey)}
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                              wallpaperTheme === themeKey
                                ? 'bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-teal-200'
                                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                            }`}
                          >
                            <span
                              className={`w-3 h-3 rounded-full border ${
                                themeKey === 'accent'
                                  ? `${THEME_SWATCH_GRADIENT[accentTheme]} border-white/60`
                                  : WALLPAPER_STYLES[themeKey].swatch
                              }`}
                              aria-hidden="true"
                            />
                            <span>
                              {themeKey === 'accent'
                                ? activeTheme.label
                                : WALLPAPER_STYLES[themeKey].label}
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
                    <div
                      key={`week-${demoPlan}`}
                      className="space-y-4 khutta-panel-enter"
                    >
                      {/* Mobile Day Tabs (< sm) */}
                      <div className="sm:hidden space-y-3">
                        <div className="grid grid-cols-5 gap-1.5">
                          {DEMO_DAYS.map((day) => {
                            const isOff = day.code === activePlan.daysOff;
                            const isSelected = mobileDay === day.code;
                            return (
                              <button
                                key={day.code}
                                type="button"
                                onClick={() => setMobileDay(day.code)}
                                className={`py-2 px-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
                                  isSelected
                                    ? 'bg-teal-700 text-white'
                                    : isOff
                                    ? 'bg-slate-100/80 dark:bg-slate-900 text-slate-400 dark:text-slate-500 border border-dashed border-slate-300 dark:border-slate-700'
                                    : 'bg-slate-200/70 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200'
                                }`}
                              >
                                {day.label}
                              </button>
                            );
                          })}
                        </div>

                        {mobileDay === activePlan.daysOff ? (
                          <div className="min-h-[128px] rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-white/60 dark:bg-slate-900/40 flex flex-col items-center justify-center gap-1 text-center p-4">
                            <span className="text-sm font-bold text-slate-600 dark:text-slate-300">
                              يوم إجازة
                            </span>
                            <span className="text-xs text-slate-500 dark:text-slate-400">
                              لا توجد محاضرات مجدولة في هذا اليوم
                            </span>
                          </div>
                        ) : (
                          <div className="space-y-2.5 min-h-[128px]">
                            {activeMobileBlocks.map((block) => {
                              const isSelected = selectedBlock.id === block.id;
                              const isSwapped = lastSwapCode === block.code;
                              return (
                                <button
                                  key={`${block.id}-${isSwapped ? swapAnimKey : 0}`}
                                  type="button"
                                  onClick={() => handleSelectBlock(block)}
                                  className={`w-full text-right rounded-xl border p-3 flex items-center justify-between gap-3 transition-transform duration-150 cursor-pointer ${
                                    block.cardClass
                                  } ${isSwapped ? 'khutta-swap-pop' : ''} ${
                                    isSelected
                                      ? 'ring-2 ring-teal-600/70 dark:ring-teal-400/70'
                                      : ''
                                  }`}
                                >
                                  <div className="space-y-0.5 min-w-0">
                                    <div className="text-sm font-bold">
                                      {block.title}
                                    </div>
                                    <div className="text-xs opacity-80">
                                      {block.instructor}
                                    </div>
                                  </div>
                                  <div
                                    className={`text-xs font-semibold tabular-nums shrink-0 ${block.timeClass}`}
                                  >
                                    {block.time}
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>

                      {/* Tablet / Desktop 5-Column Weekly Grid (sm+) */}
                      <div className="hidden sm:block space-y-3">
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
                                {isOff ? `${day.label} (إجازة)` : day.label}
                              </div>
                            );
                          })}
                        </div>

                        <div className="grid grid-cols-5 gap-2 items-start min-h-[156px]">
                          {DEMO_DAYS.map((day) => {
                            const isOff = day.code === activePlan.daysOff;
                            const dayBlocks = resolvedBlocks.filter(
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
                                  const isSwapped = lastSwapCode === block.code;
                                  const isUsingAlt =
                                    swapIndexByCode[block.code] !== undefined;
                                  return (
                                    <button
                                      key={`${block.id}-${isSwapped ? swapAnimKey : 0}`}
                                      type="button"
                                      onClick={() => handleSelectBlock(block)}
                                      className={`w-full text-right rounded-lg border p-2 space-y-1 transition-transform duration-150 cursor-pointer hover:-translate-y-0.5 ${
                                        block.cardClass
                                      } ${isSwapped ? 'khutta-swap-pop' : ''} ${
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
                                      {isUsingAlt && (
                                        <div className="text-[9.5px] font-semibold opacity-75">
                                          شعبة بديلة
                                        </div>
                                      )}
                                    </button>
                                  );
                                })}
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Selected Course Inspector Bar with Interactive «امتلأت» Swap */}
                      <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-3.5 py-2.5 space-y-2 text-xs">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 min-w-0">
                            <span className="font-bold text-slate-900 dark:text-white">
                              {selectedBlock.title}
                            </span>
                            <span
                              aria-hidden="true"
                              className="text-slate-300 dark:text-slate-700"
                            >
                              ·
                            </span>
                            <span className="text-slate-600 dark:text-slate-400">
                              {selectedBlock.instructor}
                            </span>
                            <span
                              aria-hidden="true"
                              className="text-slate-300 dark:text-slate-700"
                            >
                              ·
                            </span>
                            <span className="text-emerald-700 dark:text-emerald-400 font-medium tabular-nums">
                              {selectedBlock.seats}
                            </span>
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0">
                            {selectedHasAlts && (
                              <button
                                type="button"
                                onClick={handleSimulateFull}
                                className="h-7 px-2.5 rounded-md border border-rose-200 dark:border-rose-800/80 bg-rose-50/70 dark:bg-rose-950/40 hover:bg-rose-100 dark:hover:bg-rose-900/50 text-[11px] font-semibold text-rose-700 dark:text-rose-300 inline-flex items-center gap-1 whitespace-nowrap transition-colors cursor-pointer"
                              >
                                <Ban className="w-3 h-3 shrink-0" />
                                <span>امتلأت؟ بديل</span>
                              </button>
                            )}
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

                        {swapNotice && (
                          <div className="pt-1.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2 text-[11px] khutta-panel-enter">
                            <span className="text-teal-800 dark:text-teal-300 font-medium tabular-nums">
                              {swapNotice}
                            </span>
                            {hasAnySwaps && (
                              <button
                                type="button"
                                onClick={handleResetSwaps}
                                className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                              >
                                <RotateCcw className="w-3 h-3" />
                                <span>إعادة</span>
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {previewTab === 'finals' && (
                    <div
                      key="finals"
                      className="space-y-3 max-w-md mx-auto w-full khutta-panel-enter"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 pb-1">
                        <span className="font-bold text-slate-800 dark:text-slate-200">
                          مرتّبة بالأيام مع التاريخ الهجري
                        </span>
                        <span className="text-[11px] text-teal-700 dark:text-teal-300 font-semibold whitespace-nowrap">
                          تذكير: {reminderPreview === 'both' ? 'يوم وساعتين' : 'ساعتين'}
                        </span>
                      </div>

                      {liveFinals.map((exam) => (
                        <div key={exam.crn} className="space-y-1.5">
                          <div className="flex items-center justify-between px-3 py-1 rounded-md bg-slate-200/70 dark:bg-slate-800/90 text-[11px] font-bold text-slate-800 dark:text-slate-200 tabular-nums">
                            <span>
                              {exam.weekdayLabel} · {exam.gregorianLabel}
                            </span>
                            <span className="text-slate-600 dark:text-slate-400">
                              {exam.countdown}
                            </span>
                          </div>
                          <div
                            className={`rounded-xl border px-3.5 py-2.5 flex items-center justify-between gap-3 transition-transform duration-150 hover:-translate-y-0.5 ${exam.cardClass}`}
                          >
                            <div className="space-y-1 min-w-0">
                              <div className="text-xs sm:text-sm font-extrabold truncate">
                                {exam.title}
                              </div>
                              <div
                                className={`flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] tabular-nums ${exam.metaClass}`}
                              >
                                {exam.hijri && (
                                  <>
                                    <span>{exam.hijri}</span>
                                    <span aria-hidden="true">·</span>
                                  </>
                                )}
                                <span className="inline-flex items-center gap-1">
                                  <Clock className="w-3 h-3 shrink-0" />
                                  <span>{exam.time}</span>
                                </span>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => void handleCopyDemoCrn(exam.crn)}
                              className={`h-7 px-2.5 rounded-md text-[11px] font-mono font-bold inline-flex items-center gap-1 shrink-0 cursor-pointer tabular-nums transition-colors ${exam.copyClass}`}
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
                    <div
                      key="wallpaper"
                      className="grid sm:grid-cols-12 gap-5 items-center khutta-panel-enter"
                    >
                      <div
                        className="sm:col-span-6 flex justify-center py-1"
                        onPointerMove={handlePhonePointerMove}
                        onPointerLeave={resetPhoneTilt}
                      >
                        <div
                          className={`w-[218px] rounded-[28px] border-[5px] border-slate-800 dark:border-slate-700 p-3 shadow-lg transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${wpStyle.bg}`}
                          style={{
                            transform: `perspective(900px) rotateX(${phoneTilt.rx}deg) rotateY(${phoneTilt.ry}deg)`,
                          }}
                        >
                          {/* Safe Top Clock Area */}
                          <div className="text-center pt-2 pb-2.5 space-y-0.5">
                            <div className={`text-[10px] font-medium ${wpStyle.subtext}`}>
                              {todayHijriLabel}
                            </div>
                            <div
                              className={`text-3xl font-extrabold leading-none tabular-nums ${wpStyle.clock}`}
                            >
                              9:41
                            </div>
                            {trimmedName && (
                              <div
                                className={`pt-1 text-[10px] font-bold truncate ${wpStyle.accentText}`}
                              >
                                {trimmedName}
                              </div>
                            )}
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
                                  <div className="opacity-80 font-mono text-[6.5px]">
                                    45123
                                  </div>
                                )}
                              </div>
                              <div className="rounded p-1 bg-sky-600 text-center">
                                قضاء
                                {wallpaperShowCrn && (
                                  <div className="opacity-80 font-mono text-[6.5px]">
                                    45210
                                  </div>
                                )}
                              </div>
                              <div className="rounded p-1 bg-rose-600 text-center">
                                إثبات
                                {wallpaperShowCrn && (
                                  <div className="opacity-80 font-mono text-[6.5px]">
                                    45288
                                  </div>
                                )}
                              </div>
                              <div className="rounded p-1 bg-emerald-600 text-center">
                                مرافعات
                                {wallpaperShowCrn && (
                                  <div className="opacity-80 font-mono text-[6.5px]">
                                    45189
                                  </div>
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
                                <span>{nearestExamHijri} · 9:30 ص</span>
                              </div>
                            )}
                          </div>

                          <div className="mt-3 mx-auto w-14 h-1 rounded-full bg-slate-400/50" />
                        </div>
                      </div>

                      <div className="sm:col-span-6 space-y-3.5">
                        <div className="space-y-1">
                          <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                            خلفية شاشة قفل جاهزة بمقاس الجوال
                          </h3>
                          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                            مساحة علوية مخصصة للساعة والتاريخ حتى لا تُغطّى محاضراتك، مع إمكانية إظهار اسم الجدول المفضل وتغيير الثيم مباشرة.
                          </p>
                        </div>

                        <div className="space-y-2">
                          <label className="block">
                            <span className="sr-only">اسم الجدول المفضل على الخلفية</span>
                            <input
                              type="text"
                              value={wallpaperStudentName}
                              maxLength={24}
                              onChange={(e) => setWallpaperStudentName(e.target.value)}
                              placeholder="اكتب اسم الجدول ليظهر على الخلفية..."
                              className="w-full h-9 px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600/35 focus:border-teal-600 transition-colors"
                            />
                          </label>

                          <button
                            type="button"
                            onClick={() => setWallpaperShowFinals((v) => !v)}
                            className="w-full flex items-center justify-between px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-semibold cursor-pointer hover:border-slate-300 dark:hover:border-slate-700 transition-colors"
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
                            className="w-full flex items-center justify-between px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-semibold cursor-pointer hover:border-slate-300 dark:hover:border-slate-700 transition-colors"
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
                <div className="px-4 py-2.5 border-t border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                  {previewTab === 'week'
                    ? `${activePlan.label} · 4 أيام دوام · ${activePlan.range} · جرّب الضغط على أي حصة ثم زر «امتلأت؟ بديل»`
                    : previewTab === 'finals'
                    ? 'جاهز للتصدير مباشرة إلى تقويم الآيفون وجوجل وأوتلوك'
                    : 'دقة عالية جاهزة للتحميل مباشرة كخلفية جوال أو صورة أفقية كاملة'}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Live 5-College Coverage Strip + Instant Quick Search */}
        {liveData.colleges.length > 0 && (
          <section
            id="colleges"
            className="border-b border-slate-200/80 dark:border-slate-800/80 bg-slate-50 dark:bg-slate-950"
          >
            <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-8 sm:py-10 space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-0.5">
                  <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                    مقررات مصنّفة عبر {liveData.colleges.length} كليات
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    ابحث مباشرة عن أي مقرر أو محاضر للوصول إلى شعبه أو جدوله فوراً.
                  </p>
                </div>

                {/* Quick Live Search Input */}
                <div ref={searchWrapRef} className="relative w-full md:w-[360px]">
                  <Search
                    className="w-4 h-4 text-slate-400 pointer-events-none absolute top-1/2 -translate-y-1/2 right-3"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={quickQuery}
                    onFocus={() => setSearchFocused(true)}
                    onChange={(e) => {
                      setQuickQuery(e.target.value);
                      setSearchFocused(true);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Escape') {
                        setSearchFocused(false);
                        setQuickQuery('');
                      }
                    }}
                    placeholder="ابحث باسم مقرر، رمز، أو محاضر..."
                    aria-label="بحث سريع عن مقرر أو محاضر"
                    className="w-full h-10 pr-9 pl-9 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600/30 focus:border-teal-600 transition-colors"
                  />
                  {hasSearchQuery && (
                    <button
                      type="button"
                      onClick={() => setQuickQuery('')}
                      aria-label="مسح البحث"
                      className="absolute top-1/2 -translate-y-1/2 left-2.5 p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}

                  {showSearchDropdown && (
                    <div
                      role="listbox"
                      aria-label="نتائج البحث السريع"
                      className="absolute z-20 mt-2 w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-lg overflow-hidden max-h-[340px] overflow-y-auto khutta-panel-enter"
                    >
                      {totalQuickMatches === 0 ? (
                        <div className="p-4 text-center text-xs text-slate-500 dark:text-slate-400">
                          لا توجد نتائج مطابقة لهذا البحث.
                        </div>
                      ) : (
                        <div className="divide-y divide-slate-100 dark:divide-slate-800">
                          {quickResults.instructors.length > 0 && (
                            <div className="p-1.5">
                              <div className="px-2.5 py-1 text-[11px] font-bold text-slate-500 dark:text-slate-400">
                                المحاضرون
                              </div>
                              {quickResults.instructors.map((inst) => (
                                <button
                                  key={inst.key}
                                  type="button"
                                  role="option"
                                  aria-selected={false}
                                  onClick={() => {
                                    setSearchFocused(false);
                                    if (onSelectInstructor) {
                                      onSelectInstructor(inst.key);
                                    } else if (onOpenInstructors) {
                                      onOpenInstructors();
                                    } else {
                                      onEnterWorkspace();
                                    }
                                  }}
                                  className="w-full px-2.5 py-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/70 text-right flex items-center justify-between gap-2 transition-colors cursor-pointer"
                                >
                                  <div className="min-w-0">
                                    <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
                                      {inst.name}
                                    </div>
                                    <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate tabular-nums">
                                      {inst.collegeLabel} · {inst.sectionsCount} شعب
                                    </div>
                                  </div>
                                  <span className="text-[11px] font-semibold text-teal-700 dark:text-teal-400 whitespace-nowrap shrink-0">
                                    عرض الجدول
                                  </span>
                                </button>
                              ))}
                            </div>
                          )}

                          {quickResults.courses.length > 0 && (
                            <div className="p-1.5">
                              <div className="px-2.5 py-1 text-[11px] font-bold text-slate-500 dark:text-slate-400">
                                المقررات
                              </div>
                              {quickResults.courses.map((item) => (
                                <button
                                  key={item.key}
                                  type="button"
                                  role="option"
                                  aria-selected={false}
                                  onClick={() => {
                                    setSearchFocused(false);
                                    if (onSelectCourse) {
                                      onSelectCourse(item.course);
                                    } else {
                                      onStartFromBank();
                                    }
                                  }}
                                  className="w-full px-2.5 py-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/70 text-right flex items-center justify-between gap-2 transition-colors cursor-pointer"
                                >
                                  <div className="min-w-0">
                                    <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
                                      {item.course.title}
                                    </div>
                                    <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate tabular-nums">
                                      {item.course.code} · {item.collegeLabel} · {item.sectionsCount} شعب
                                    </div>
                                  </div>
                                  <span className="text-[11px] font-semibold text-teal-700 dark:text-teal-400 whitespace-nowrap shrink-0">
                                    إضافة
                                  </span>
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-6 gap-y-5 border-t border-slate-200 dark:border-slate-800 pt-5">
                {liveData.colleges.map((col) => (
                  <button
                    key={col.id}
                    type="button"
                    onClick={onStartFromBank}
                    className="text-right group cursor-pointer space-y-1 transition-transform duration-150 hover:-translate-y-0.5"
                  >
                    <div className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-teal-700 dark:group-hover:text-teal-400 transition-colors">
                      {col.label}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      {col.courses} مقرراً · {col.sections} شعبة
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Asymmetric Bento Grid Capabilities */}
        <section
          id="features"
          ref={featuresReveal.ref}
          className={`max-w-[1280px] mx-auto px-4 sm:px-8 py-14 sm:py-16 space-y-8 khutta-reveal ${
            featuresReveal.visible ? 'is-visible' : ''
          }`}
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
            {/* Row 1 Wide: Conflict-Free Scheduling */}
            <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col justify-between gap-4 transition-transform duration-200 hover:-translate-y-0.5">
              <div className="space-y-2">
                <div className="flex items-center gap-2.5 text-slate-900 dark:text-white">
                  <ShieldCheck className="w-5 h-5 text-teal-700 dark:text-teal-400 shrink-0" />
                  <h3 className="text-base sm:text-lg font-bold">
                    توليد بدون تعارض مع تبديل فوري للشعب
                  </h3>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl">
                  يستبعد المحرك تلقائياً أي تداخل في أوقات المحاضرات أو الاختبارات النهائية، ويتيح تحديد أيام الإجازة، وتفضيل أو استبعاد المحاضرين، وتسمية الجداول المفضلة والمقارنة بين جدولين جنباً إلى جنب، مع زر «امتلأت» للبديل الفوري.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
                <span className="inline-flex items-center gap-1.5">
                  <RefreshCw className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400" />
                  تبديل من داخل الجدول
                </span>
                <span aria-hidden="true">·</span>
                <span>مقارنة جدولين مفضلين</span>
                <span aria-hidden="true">·</span>
                <span>رابط مشاركة مباشر</span>
              </div>
            </div>

            {/* Row 1 Narrow: Instructor Schedules + PNG Export */}
            <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col justify-between gap-4 transition-transform duration-200 hover:-translate-y-0.5">
              <div className="space-y-2">
                <div className="flex items-center gap-2.5 text-slate-900 dark:text-white">
                  <Users className="w-5 h-5 text-teal-700 dark:text-teal-400 shrink-0" />
                  <h3 className="text-base sm:text-lg font-bold">
                    جداول المحاضرين وتصديرها كصورة
                  </h3>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {liveData.instructorsCount > 0
                    ? `استعرض ${liveData.instructorsCount} محاضراً مصنّفين حسب الكلية، واطّلع على سجل التدريس السابق لآخر فصلين، واستبعد أي محاضر من التوليد، وأضف ملاحظاتك الخاصة المحفوظة على جهازك فقط، مع تصدير جدول المحاضر كصورة.`
                    : 'استعرض المحاضرين مصنّفين حسب الكلية، واطّلع على سجل التدريس السابق لآخر فصلين، واستبعد أي محاضر من التوليد، وأضف ملاحظاتك الخاصة المحفوظة على جهازك فقط، مع تصدير جدول المحاضر كصورة.'}
                </p>
              </div>
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={onOpenInstructors ?? onEnterWorkspace}
                  className="text-xs font-bold text-teal-700 dark:text-teal-400 hover:underline inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>تصفّح جداول المحاضرين</span>
                  <ArrowLeft className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Row 2 Narrow: Personal Time Blocks & Prediction */}
            <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col justify-between gap-4 transition-transform duration-200 hover:-translate-y-0.5">
              <div className="space-y-2">
                <div className="flex items-center gap-2.5 text-slate-900 dark:text-white">
                  <CalendarOff className="w-5 h-5 text-teal-700 dark:text-teal-400 shrink-0" />
                  <h3 className="text-base sm:text-lg font-bold">
                    حجز الأوقات الشخصية والتوقع الذكي
                  </h3>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  احجز ساعات عملك أو ارتباطاتك الخاصة ليبني المحرك جدولك خارجها تلقائياً، واطّلع على التوقع غير الرسمي للمحاضرين في الشعب التي لم يُنشر اسم مدرّسها بعد.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
                <span>أوقات فراغ مخصصة</span>
                <span aria-hidden="true">·</span>
                <span>توقّع مبني على سجل الشعب</span>
              </div>
            </div>

            {/* Row 2 Wide: Lock-Screen Wallpaper + 5 Live Color Themes */}
            <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col justify-between gap-4 transition-transform duration-200 hover:-translate-y-0.5">
              <div className="space-y-2">
                <div className="flex items-center gap-2.5 text-slate-900 dark:text-white">
                  <Smartphone className="w-5 h-5 text-teal-700 dark:text-teal-400 shrink-0" />
                  <h3 className="text-base sm:text-lg font-bold">
                    خلفية شاشة قفل بـ 5 ثيمات لونية ووضع ليلي ونهاري
                  </h3>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl">
                  صدّر جدولك كخلفية جوال عالية الدقة بمساحة آمنة للساعة والتاريخ أو كصورة أفقية كاملة، مع خيار إظهار اسم الجدول المفضل. جرّب الثيمات اللونية الخمسة مباشرة على الموقع وعلى معاينة الجوال في الأعلى.
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                <div className="flex flex-wrap items-center gap-2.5">
                  {APP_THEMES.map((theme) => {
                    const isActive = accentTheme === theme.id;
                    return (
                      <button
                        key={theme.id}
                        type="button"
                        onClick={() => {
                          onChangeAccentTheme(theme.id);
                          setWallpaperTheme('accent');
                        }}
                        className={`inline-flex items-center gap-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                          isActive
                            ? 'text-teal-800 dark:text-teal-300'
                            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                        }`}
                      >
                        <span
                          className={`w-3.5 h-3.5 rounded-full transition-transform ${THEME_SWATCH_GRADIENT[theme.id]} ${
                            isActive
                              ? 'ring-2 ring-offset-2 ring-slate-400 dark:ring-offset-slate-900 scale-110'
                              : ''
                          }`}
                          aria-hidden="true"
                        />
                        <span>{theme.label}</span>
                      </button>
                    );
                  })}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setPreviewTab('wallpaper');
                    document
                      .getElementById('interactive-preview')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="text-xs font-bold text-teal-700 dark:text-teal-400 hover:underline inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  <ImageDown className="w-3.5 h-3.5" />
                  <span>معاينة الخلفية</span>
                </button>
              </div>
            </div>

            {/* Row 3 Narrow: Finals Calendar Export */}
            <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col justify-between gap-4 transition-transform duration-200 hover:-translate-y-0.5">
              <div className="space-y-2">
                <div className="flex items-center gap-2.5 text-slate-900 dark:text-white">
                  <CalendarPlus className="w-5 h-5 text-teal-700 dark:text-teal-400 shrink-0" />
                  <h3 className="text-base sm:text-lg font-bold">
                    تصدير الاختبارات لتقويم الجوال
                  </h3>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  استعرض الاختبارات النهائية مرتّبة بالأيام مع التاريخ الهجري والعد التنازلي الحي، وأضفها دفعة واحدة إلى تقويم الآيفون وجوجل مع تذكير قبل الاختبار بيوم أو ساعتين.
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

            {/* Row 3 Wide: College Taxonomy, AI Connect & Interactive Guide */}
            <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col justify-between gap-4 transition-transform duration-200 hover:-translate-y-0.5">
              <div className="space-y-2">
                <div className="flex items-center gap-2.5 text-slate-900 dark:text-white">
                  <BookOpen className="w-5 h-5 text-teal-700 dark:text-teal-400 shrink-0" />
                  <h3 className="text-base sm:text-lg font-bold">
                    متابعة الخطط الدراسية، التصنيف بالكليات، وربط الذكاء الاصطناعي
                  </h3>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl">
                  تابع المواد المنجزة والمتبقية في خطط الشريعة وأصول الدين والدعوة واللغة العربية وحريملاء (15 برنامجاً عبر 4 كليات) وأضف المتاح منها لجدولك مباشرة، إلى جانب تصنيف المقررات بالأقسام، وربط الذكاء الاصطناعي، ودليل استخدام تفاعلي.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                {onOpenAiConnect && (
                  <button
                    type="button"
                    onClick={onOpenAiConnect}
                    className="text-xs font-bold text-teal-700 dark:text-teal-400 hover:underline inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Link2 className="w-3.5 h-3.5" />
                    <span>خطوات ربط الذكاء الاصطناعي</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={onOpenGuide ?? onEnterWorkspace}
                  className="text-xs font-bold text-slate-700 dark:text-slate-300 hover:text-teal-700 dark:hover:text-teal-400 hover:underline inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  <span>فتح دليل الاستخدام</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* How it Works — Clean Editorial Sequence */}
        <section
          id="how-it-works"
          ref={stepsReveal.ref}
          className={`border-t border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-900/40 khutta-reveal ${
            stepsReveal.visible ? 'is-visible' : ''
          }`}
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
                  اختر مقرراتك من كليتك
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  أضف موادك من {courseBankCount} مقرراً مصنّفاً بالأقسام مع عرض أسماء المحاضرين وحالة المقاعد، أو تصفّح جداول المحاضرين مباشرة.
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
                  حدّد أيام الإجازة والأوقات الشخصية المحجوزة، وفضّل أو استبعد المحاضرين، وصفِّ قائمة الشعب بالخيارات المفتوحة أو التي تحمل اسم محاضر.
                </p>
              </div>

              <div className="space-y-2">
                <div className="text-sm font-mono font-bold text-teal-700 dark:text-teal-400 tabular-nums">
                  03.
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  احفظ جدولك وشاركه وصدّر اختباراتك
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  انسخ أرقام الشعب لنظام بانر، أو انسخ رابطاً مباشراً لجدولك، وقارن بين جداولك المفضلة بأسمائها، وحمّله كخلفية جوال أو صدّر اختباراتك النهائية للتقويم.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Concise FAQ Section */}
        <section
          id="faq"
          className="border-t border-slate-200/80 dark:border-slate-800/80 bg-slate-50 dark:bg-slate-950"
        >
          <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-14 sm:py-16 grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4 space-y-2">
              <h2
                className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white"
                style={{ textWrap: 'balance' }}
              >
                أسئلة شائعة
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                أهم الإجابات المختصرة حول دقة البيانات، وأسماء المحاضرين، وطريقة حفظ جداولك.
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={item.question}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${idx}`}
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="w-full py-4 sm:py-5 flex items-center justify-between gap-4 text-right cursor-pointer group"
                    >
                      <span className="text-sm sm:text-base font-bold text-slate-900 dark:text-white group-hover:text-teal-700 dark:group-hover:text-teal-400 transition-colors">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-teal-700 dark:text-teal-400' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div
                        id={`faq-panel-${idx}`}
                        className="pb-5 pl-6 text-sm text-slate-600 dark:text-slate-400 leading-[1.85]"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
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
                تُحفظ اختياراتك وجداولك المفضلة وملاحظاتك تلقائياً على جهازك للرجوع إليها في أي وقت.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={onStartFromBank}
                className="h-11 px-5 rounded-lg bg-teal-700 hover:bg-teal-800 active:scale-[0.98] text-white text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer transition-all"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>اختيار المقررات ({courseBankCount})</span>
              </button>
              <button
                type="button"
                onClick={onStartWithDemo}
                className="h-11 px-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 active:scale-[0.98] text-slate-800 dark:text-slate-200 text-sm font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-all"
              >
                <span>تجربة مثال</span>
              </button>
              {isOwnerMode && (
                <button
                  type="button"
                  onClick={onStartFromBanner}
                  className="h-11 px-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 active:scale-[0.98] text-slate-800 dark:text-slate-200 text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer transition-all"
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
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-6 space-y-3 text-xs text-slate-500 dark:text-slate-400">
          <p className="leading-relaxed text-slate-500 dark:text-slate-400">
            تنبيه: جميع البيانات والمواعيد وأسماء المحاضرين المعروضة قد تتغيّر أو
            تحتمل الخطأ؛ المرجع الرسمي والمعتمد هو نظام الجامعة (بانر) فقط،
            وخُطّة مجرد أداة مساعدة لتنظيم الجدول وترتيب الخيارات.
          </p>
          <div className="pt-3 border-t border-slate-200/70 dark:border-slate-800/70 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-bold text-slate-800 dark:text-slate-200">
              خُطّة
            </span>
            <span aria-hidden="true">·</span>
            <span>منظم الجداول الجامعية</span>
            <span aria-hidden="true">·</span>
            <span>آخر تحديث للبيانات: {DATA_LAST_UPDATED_LABEL}</span>
            <span aria-hidden="true">·</span>
            <span>بياناتك محفوظة محلياً على جهازك</span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {onOpenGuide && (
              <button
                type="button"
                onClick={onOpenGuide}
                className="inline-flex items-center gap-1 hover:text-teal-700 dark:hover:text-teal-400 transition-colors cursor-pointer"
              >
                <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>دليل الاستخدام</span>
              </button>
            )}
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
        </div>
      </footer>
    </div>
  );
};
