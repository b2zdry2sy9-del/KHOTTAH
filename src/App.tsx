import { useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Copy,
  Check,
  Download,
  Moon,
  Sun,
  RotateCcw,
  UploadCloud,
  BookOpen,
  Ban,
  Undo2,
  CalendarRange,
  ChevronDown,
  ChevronUp,
  Plus,
  Sparkles,
  ImageDown,
} from 'lucide-react';
import { DEFAULT_COURSE_BANK, INITIAL_COURSES } from './data/defaultCourseBank';
import type {
  AIPreferencesResult,
  BankCourse,
  ConflictSuggestion,
  Course,
  DayCode,
  FinalExam,
  ScrapedSectionInput,
  SortBy,
} from './types/schedule';
import {
  dayLabel,
  formatMinutes,
  formatReadableDate,
  generateSchedules,
  getCourseKey,
  mergeScrapedSectionsIntoBank,
  parseSeatInfo,
  resolveColorClasses,
} from './utils/scheduleEngine';
import { AiAssistantBar } from './components/AiAssistantBar';
import { ConflictExplainerPanel } from './components/ConflictExplainerPanel';
import { BannerImportModal } from './components/BannerImportModal';
import { WeeklyTimetable } from './components/WeeklyTimetable';
import { CourseSidebar } from './components/CourseSidebar';
import { WelcomePage } from './components/WelcomePage';
import { exportScheduleToPng } from './utils/exportScheduleImage';

const STORAGE_KEY = 'khutta_schedule_state_v10';

interface PersistedState {
  courseBank: BankCourse[];
  courses: Course[];
  offDays: DayCode[];
  minTime: string;
  maxTime: string;
  sortBy: SortBy;
  excludeClosed: boolean;
  preventSameDayExams: boolean;
  currentScheduleIdx: number;
  darkMode?: boolean;
  hasSeenWelcome?: boolean;
}

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      if (Array.isArray(parsed.courseBank) && Array.isArray(parsed.courses)) {
        return {
          courseBank: parsed.courseBank,
          courses: parsed.courses,
          offDays: Array.isArray(parsed.offDays) ? parsed.offDays : [],
          minTime: parsed.minTime || '420',
          maxTime: parsed.maxTime || '780',
          sortBy: parsed.sortBy || 'early',
          excludeClosed: Boolean(parsed.excludeClosed),
          preventSameDayExams:
            typeof parsed.preventSameDayExams === 'boolean'
              ? parsed.preventSameDayExams
              : true,
          currentScheduleIdx: Number(parsed.currentScheduleIdx) || 0,
          darkMode: Boolean(parsed.darkMode),
          hasSeenWelcome:
            typeof parsed.hasSeenWelcome === 'boolean'
              ? parsed.hasSeenWelcome
              : parsed.courses.length > 0,
        };
      }
    }
  } catch {
    // ignore corrupted storage
  }

  return {
    courseBank: DEFAULT_COURSE_BANK,
    courses: INITIAL_COURSES,
    offDays: [],
    minTime: '420',
    maxTime: '780',
    sortBy: 'early',
    excludeClosed: false,
    preventSameDayExams: true,
    currentScheduleIdx: 0,
    darkMode: false,
    hasSeenWelcome: false,
  };
}

export default function App() {
  const initial = useMemo(() => loadInitialState(), []);

  const [courseBank, setCourseBank] = useState<BankCourse[]>(initial.courseBank);
  const [courses, setCourses] = useState<Course[]>(initial.courses);
  const [offDays, setOffDays] = useState<DayCode[]>(initial.offDays);
  const [minTime, setMinTime] = useState<string>(initial.minTime);
  const [maxTime, setMaxTime] = useState<string>(initial.maxTime);
  const [sortBy, setSortBy] = useState<SortBy>(initial.sortBy);
  const [excludeClosed, setExcludeClosed] = useState<boolean>(
    initial.excludeClosed
  );
  const [preventSameDayExams, setPreventSameDayExams] = useState<boolean>(
    initial.preventSameDayExams
  );
  const [currentScheduleIdx, setCurrentScheduleIdx] = useState<number>(
    initial.currentScheduleIdx
  );
  const [darkMode, setDarkMode] = useState<boolean>(Boolean(initial.darkMode));
  const [hasSeenWelcome, setHasSeenWelcome] = useState<boolean>(
    Boolean(initial.hasSeenWelcome)
  );
  const [isRevisitingWelcome, setIsRevisitingWelcome] = useState(false);
  const [isBannerModalOpen, setIsBannerModalOpen] = useState(false);
  const [openBankSignal, setOpenBankSignal] = useState(0);
  const [copiedAllCrns, setCopiedAllCrns] = useState(false);
  const [copiedItemCrn, setCopiedItemCrn] = useState<string | null>(null);
  const [isSummaryExpanded, setIsSummaryExpanded] = useState(false);
  const [confirmingReset, setConfirmingReset] = useState(false);
  const [imageExportState, setImageExportState] = useState<
    'idle' | 'exporting' | 'saved'
  >('idle');
  const [jumpInput, setJumpInput] = useState('1');
  const [lastExcludedToast, setLastExcludedToast] = useState<{
    courseKey: string;
    crn: string;
    courseTitle: string;
  } | null>(null);

  // Sync dark class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  // Persist state
  useEffect(() => {
    try {
      const payload: PersistedState = {
        courseBank,
        courses,
        offDays,
        minTime,
        maxTime,
        sortBy,
        excludeClosed,
        preventSameDayExams,
        currentScheduleIdx,
        darkMode,
        hasSeenWelcome,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // ignore quota error
    }
  }, [
    courseBank,
    courses,
    offDays,
    minTime,
    maxTime,
    sortBy,
    excludeClosed,
    preventSameDayExams,
    currentScheduleIdx,
    darkMode,
    hasSeenWelcome,
  ]);

  const { schedules, truncated } = useMemo(
    () =>
      generateSchedules(courses, {
        offDays,
        minTime: Number(minTime),
        maxTime: Number(maxTime),
        sortBy,
        excludeClosed,
        preventSameDayExams,
      }),
    [courses, offDays, minTime, maxTime, sortBy, excludeClosed, preventSameDayExams]
  );

  // Clamp index when schedules count changes
  const safeIdx =
    schedules.length > 0 ? Math.min(currentScheduleIdx, schedules.length - 1) : 0;
  const currentSchedule = schedules[safeIdx] ?? null;
  const enabledCount = courses.filter((c) => c.enabled).length;

  useEffect(() => {
    setJumpInput(String(safeIdx + 1));
  }, [safeIdx]);

  // Keyboard arrow navigation between schedules (RTL: ArrowRight=prev, ArrowLeft=next)
  useEffect(() => {
    if (schedules.length <= 1 || isBannerModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        setCurrentScheduleIdx((i) => Math.max(0, i - 1));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setCurrentScheduleIdx((i) => Math.min(schedules.length - 1, i + 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [schedules.length, isBannerModalOpen]);

  const handleToggleOffDay = (day: DayCode) => {
    setOffDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
    setCurrentScheduleIdx(0);
  };

  const handleToggleCourseEnabled = (courseKey: string) => {
    setCourses((prev) =>
      prev.map((c) =>
        getCourseKey(c) === courseKey ? { ...c, enabled: !c.enabled } : c
      )
    );
    setCurrentScheduleIdx(0);
  };

  const handleToggleCourseExpanded = (courseKey: string) => {
    setCourses((prev) =>
      prev.map((c) =>
        getCourseKey(c) === courseKey ? { ...c, expanded: !c.expanded } : c
      )
    );
  };

  const handleRemoveCourse = (courseKey: string) => {
    setCourses((prev) => prev.filter((c) => getCourseKey(c) !== courseKey));
    setCurrentScheduleIdx(0);
  };

  const handleAddCourseFromBank = (bankCourse: BankCourse) => {
    setCourses((prev) => {
      const targetKey = getCourseKey(bankCourse);
      if (prev.some((c) => getCourseKey(c) === targetKey)) return prev;
      return [
        ...prev,
        {
          ...bankCourse,
          enabled: true,
          expanded: false,
          pinnedCrn: null,
          excludedCrns: [],
        },
      ];
    });
    setCurrentScheduleIdx(0);
  };

  const handleTogglePinCrn = (courseKey: string, crn: string) => {
    setCourses((prev) =>
      prev.map((c) => {
        if (getCourseKey(c) !== courseKey) return c;
        const nextPin = c.pinnedCrn === crn ? null : crn;
        return {
          ...c,
          pinnedCrn: nextPin,
          excludedCrns: nextPin
            ? c.excludedCrns.filter((x) => x !== nextPin)
            : c.excludedCrns,
        };
      })
    );
    setCurrentScheduleIdx(0);
  };

  const handleToggleExcludeCrn = (courseKey: string, crn: string) => {
    setCourses((prev) =>
      prev.map((c) => {
        if (getCourseKey(c) !== courseKey) return c;
        const exists = c.excludedCrns.includes(crn);
        return {
          ...c,
          pinnedCrn: c.pinnedCrn === crn && !exists ? null : c.pinnedCrn,
          excludedCrns: exists
            ? c.excludedCrns.filter((x) => x !== crn)
            : [...c.excludedCrns, crn],
        };
      })
    );
    setCurrentScheduleIdx(0);
  };

  const handleQuickExcludeCrn = (
    courseKey: string,
    crn: string,
    courseTitle: string
  ) => {
    setCourses((prev) =>
      prev.map((c) => {
        if (getCourseKey(c) !== courseKey) return c;
        if (c.excludedCrns.includes(crn)) return c;
        return {
          ...c,
          pinnedCrn: c.pinnedCrn === crn ? null : c.pinnedCrn,
          excludedCrns: [...c.excludedCrns, crn],
        };
      })
    );
    setLastExcludedToast({ courseKey, crn, courseTitle });
    setCurrentScheduleIdx(0);
  };

  const handleSelectAlternativeSection = (
    courseKey: string,
    targetCrn: string
  ) => {
    if (!currentSchedule) return;

    const otherDesired = new Map<string, string>();
    for (const item of currentSchedule.items) {
      const k = getCourseKey({
        code: item.courseCode,
        title: item.courseTitle,
      });
      if (k !== courseKey) {
        otherDesired.set(k, item.section.crn);
      }
    }

    // 1. Check if the exact swapped schedule already exists in current schedules
    const exactIdx = schedules.findIndex((sched) =>
      sched.items.every((item) => {
        const k = getCourseKey({
          code: item.courseCode,
          title: item.courseTitle,
        });
        if (k === courseKey) return item.section.crn === targetCrn;
        return item.section.crn === otherDesired.get(k);
      })
    );

    if (exactIdx >= 0) {
      setCurrentScheduleIdx(exactIdx);
      return;
    }

    // 2. If truncated past 300 or pinned differently, pin targetCrn on that course and pick closest match
    const nextCourses = courses.map((c) =>
      getCourseKey(c) === courseKey
        ? {
            ...c,
            pinnedCrn: targetCrn,
            excludedCrns: c.excludedCrns.filter((x) => x !== targetCrn),
          }
        : c
    );
    const { schedules: nextSchedules } = generateSchedules(nextCourses, {
      offDays,
      minTime: Number(minTime),
      maxTime: Number(maxTime),
      sortBy,
      excludeClosed,
      preventSameDayExams,
    });

    let bestIdx = 0;
    let bestScore = -1;
    nextSchedules.forEach((sched, idx) => {
      let score = 0;
      for (const item of sched.items) {
        const k = getCourseKey({
          code: item.courseCode,
          title: item.courseTitle,
        });
        if (k !== courseKey && item.section.crn === otherDesired.get(k)) {
          score++;
        }
      }
      if (score > bestScore) {
        bestScore = score;
        bestIdx = idx;
      }
    });

    setCourses(nextCourses);
    setCurrentScheduleIdx(bestIdx);
  };

  const handleUndoQuickExclude = () => {
    if (!lastExcludedToast) return;
    const { courseKey, crn } = lastExcludedToast;
    setCourses((prev) =>
      prev.map((c) =>
        getCourseKey(c) === courseKey
          ? { ...c, excludedCrns: c.excludedCrns.filter((x) => x !== crn) }
          : c
      )
    );
    setLastExcludedToast(null);
    setCurrentScheduleIdx(0);
  };

  const handleCopySingleCrn = async (crn: string) => {
    try {
      await navigator.clipboard.writeText(crn);
      setCopiedItemCrn(crn);
      setTimeout(() => setCopiedItemCrn(null), 1500);
    } catch {
      // ignore clipboard restrictions
    }
  };

  const handleApplyAiPreferences = (result: AIPreferencesResult) => {
    const validDays: DayCode[] = ['U', 'M', 'T', 'W', 'R'];
    if (Array.isArray(result.offDays)) {
      setOffDays(
        result.offDays.filter((d): d is DayCode =>
          validDays.includes(d as DayCode)
        )
      );
    }

    const parsedMin = Number(result.minTime);
    const parsedMax = Number(result.maxTime);
    if (Number.isFinite(parsedMin) && parsedMin >= 420 && parsedMin <= 1260) {
      setMinTime(String(Math.round(parsedMin / 60) * 60));
    }
    if (Number.isFinite(parsedMax) && parsedMax >= 480 && parsedMax <= 1320) {
      setMaxTime(String(Math.round(parsedMax / 60) * 60));
    }

    if (typeof result.excludeClosed === 'boolean') {
      setExcludeClosed(result.excludeClosed);
    }
    if (typeof result.preventSameDayExams === 'boolean') {
      setPreventSameDayExams(result.preventSameDayExams);
    }

    const validSorts: SortBy[] = ['early', 'late', 'compact', 'days'];
    if (validSorts.includes(result.sortBy)) {
      setSortBy(result.sortBy);
    } else if (result.preferences?.preferCompact) {
      setSortBy('compact');
    } else if (result.preferences?.preferFewerDays) {
      setSortBy('days');
    } else if (result.preferences?.preferLate) {
      setSortBy('late');
    } else if (result.preferences?.preferEarly) {
      setSortBy('early');
    }

    setCurrentScheduleIdx(0);
  };

  const handleApplyConflictSuggestion = (sug: ConflictSuggestion) => {
    switch (sug.actionType) {
      case 'remove_off_day':
        setOffDays((prev) => prev.filter((d) => d !== sug.actionValue));
        break;
      case 'include_closed':
        setExcludeClosed(false);
        break;
      case 'allow_same_day_exams':
        setPreventSameDayExams(false);
        break;
      case 'widen_time': {
        const [mn, mx] = sug.actionValue.split(',').map(Number);
        setMinTime(Number.isFinite(mn) && mn >= 420 ? String(mn) : '420');
        setMaxTime(Number.isFinite(mx) && mx <= 1320 ? String(mx) : '1320');
        break;
      }
      case 'unpin_section':
        setCourses((prev) =>
          prev.map((c) =>
            getCourseKey(c) === sug.actionValue ||
            c.code === sug.actionValue ||
            c.title === sug.actionValue
              ? { ...c, pinnedCrn: null }
              : c
          )
        );
        break;
      case 'disable_course':
        setCourses((prev) =>
          prev.map((c) =>
            getCourseKey(c) === sug.actionValue ||
            c.code === sug.actionValue ||
            c.title === sug.actionValue
              ? { ...c, enabled: false }
              : c
          )
        );
        break;
      default:
        break;
    }
    setCurrentScheduleIdx(0);
  };

  const handleMergeScrapedSections = (items: ScrapedSectionInput[]) => {
    const result = mergeScrapedSectionsIntoBank(items, courseBank, courses, true);
    setCourseBank(result.nextBank);
    setCourses(result.nextCourses);
    setCurrentScheduleIdx(0);
    return {
      addedSectionsCount: result.addedSectionsCount,
      updatedSectionsCount: result.updatedSectionsCount,
      addedCoursesCount: result.addedCoursesCount,
    };
  };

  const handleUpdateSectionFinal = (
    courseKeyOrCode: string,
    crn: string,
    finalExam: FinalExam | null
  ) => {
    const updateSections = <T extends BankCourse>(list: T[]): T[] =>
      list.map((c) => {
        const matches =
          getCourseKey(c) === courseKeyOrCode ||
          (c.code === courseKeyOrCode && c.sections.some((s) => s.crn === crn));
        if (!matches) return c;
        return {
          ...c,
          sections: c.sections.map((s) =>
            s.crn === crn
              ? { ...s, finals: finalExam ? [finalExam] : [] }
              : s
          ),
        };
      });

    setCourseBank((prev) => updateSections(prev));
    setCourses((prev) => updateSections(prev));
  };

  const handleBulkAssignFinalsWeek = (sundayDateStr: string) => {
    const parts = sundayDateStr.split('-').map(Number);
    if (parts.length !== 3 || parts.some((n) => !Number.isFinite(n))) return;
    const baseSunday = new Date(parts[0], parts[1] - 1, parts[2]);

    const dayOffset: Record<string, number> = {
      S: -1,
      U: 0,
      M: 1,
      T: 2,
      W: 3,
      R: 4,
    };

    const formatYmd = (d: Date) => {
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      return `${y}-${m}-${day}`;
    };

    const applyDates = <T extends BankCourse>(list: T[]): T[] =>
      list.map((c) => ({
        ...c,
        sections: c.sections.map((s) => ({
          ...s,
          finals: s.finals.map((f) => {
            const offset = dayOffset[f.day];
            if (offset === undefined) return f;
            const target = new Date(baseSunday);
            target.setDate(baseSunday.getDate() + offset);
            return {
              ...f,
              date: formatYmd(target),
            };
          }),
        })),
      }));

    setCourseBank((prev) => applyDates(prev));
    setCourses((prev) => applyDates(prev));
  };

  const handleImportFullBackup = (data: unknown): boolean => {
    if (!data || typeof data !== 'object') return false;
    const obj = data as Partial<PersistedState>;
    if (!Array.isArray(obj.courseBank) || !Array.isArray(obj.courses)) {
      return false;
    }
    setCourseBank(obj.courseBank);
    setCourses(obj.courses);
    if (Array.isArray(obj.offDays)) setOffDays(obj.offDays);
    if (obj.minTime) setMinTime(String(obj.minTime));
    if (obj.maxTime) setMaxTime(String(obj.maxTime));
    if (obj.sortBy) setSortBy(obj.sortBy);
    if (typeof obj.excludeClosed === 'boolean') setExcludeClosed(obj.excludeClosed);
    if (typeof obj.preventSameDayExams === 'boolean') {
      setPreventSameDayExams(obj.preventSameDayExams);
    }
    setCurrentScheduleIdx(0);
    return true;
  };

  const handleExportJson = () => {
    const payload = {
      version: 8,
      savedAt: new Date().toISOString(),
      courseBank,
      courses,
      offDays,
      minTime,
      maxTime,
      sortBy,
      excludeClosed,
      preventSameDayExams,
      currentScheduleIdx: safeIdx,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `khutta_schedule_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleConfirmReset = () => {
    setCourseBank(DEFAULT_COURSE_BANK);
    setCourses(INITIAL_COURSES);
    setOffDays([]);
    setMinTime('420');
    setMaxTime('780');
    setSortBy('early');
    setExcludeClosed(false);
    setPreventSameDayExams(true);
    setCurrentScheduleIdx(0);
    setConfirmingReset(false);
  };

  const handleRequestReset = () => {
    if (courses.length === 0) {
      handleConfirmReset();
    } else {
      setConfirmingReset(true);
    }
  };

  const handleCopyAllCrns = async () => {
    if (!currentSchedule) return;
    const crns = currentSchedule.items.map((i) => i.section.crn).join(', ');
    try {
      await navigator.clipboard.writeText(crns);
      setCopiedAllCrns(true);
      setTimeout(() => setCopiedAllCrns(false), 1800);
    } catch {
      // ignore clipboard error
    }
  };

  const handleSaveScheduleImage = async () => {
    if (!currentSchedule || imageExportState === 'exporting') return;
    setImageExportState('exporting');
    try {
      await exportScheduleToPng({
        schedule: currentSchedule,
        scheduleNumber: safeIdx + 1,
        totalSchedules: schedules.length,
        offDays,
      });
      setImageExportState('saved');
      setTimeout(() => setImageExportState('idle'), 2000);
    } catch {
      setImageExportState('idle');
    }
  };

  const totalSectionsCount = useMemo(
    () => courseBank.reduce((sum, c) => sum + c.sections.length, 0),
    [courseBank]
  );

  const handleLoadDemoSample = () => {
    const demoSpecs = [
      ['1451', 'فقه الأسرة 2'],
      ['1358', 'فقه الأسرة 1'],
      ['1457', 'نظام المرافعات'],
      ['1458', 'نظام الإثبات والتنفيذ'],
      ['1356', 'فقه القضاء'],
      ['1352', 'القانون الدولي'],
    ];
    const demoCourses: Course[] = demoSpecs
      .map(([code, title]) =>
        courseBank.find((b) => b.code === code && b.title === title)
      )
      .filter((b): b is BankCourse => Boolean(b))
      .map((b) => ({
        ...b,
        enabled: true,
        expanded: false,
        pinnedCrn: null,
        excludedCrns: [],
      }));
    if (demoCourses.length > 0) {
      setCourses(demoCourses);
      setCurrentScheduleIdx(0);
    }
  };

  const dismissWelcome = () => {
    setHasSeenWelcome(true);
    setIsRevisitingWelcome(false);
    window.scrollTo({ top: 0 });
  };

  const handleWelcomeStartFromBank = () => {
    dismissWelcome();
    setOpenBankSignal((n) => n + 1);
    setTimeout(() => {
      document
        .getElementById('courses-sidebar-card')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  const handleWelcomeStartFromBanner = () => {
    dismissWelcome();
    setIsBannerModalOpen(true);
  };

  const handleWelcomeStartWithDemo = () => {
    handleLoadDemoSample();
    dismissWelcome();
  };

  if (!hasSeenWelcome || isRevisitingWelcome) {
    return (
      <WelcomePage
        courseBankCount={courseBank.length}
        totalSectionsCount={totalSectionsCount}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((v) => !v)}
        onStartFromBank={handleWelcomeStartFromBank}
        onStartFromBanner={handleWelcomeStartFromBanner}
        onStartWithDemo={handleWelcomeStartWithDemo}
        onEnterWorkspace={dismissWelcome}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      {/* Top Bar */}
      <header className="no-print sticky top-0 z-30 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xs">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-5 min-w-0">
            <button
              type="button"
              onClick={() => {
                setIsRevisitingWelcome(true);
                window.scrollTo({ top: 0 });
              }}
              title="العودة إلى صفحة المقدمة"
              className="flex items-center gap-2.5 whitespace-nowrap shrink-0 group cursor-pointer text-right"
            >
              <span className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center shadow-xs group-hover:bg-indigo-700 transition-colors">
                <CalendarRange className="w-4 h-4" aria-hidden="true" />
              </span>
              <span className="flex items-baseline gap-2">
                <span className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                  خُطّة
                </span>
                <span className="hidden sm:inline text-xs font-medium text-slate-500 dark:text-slate-400">
                  مخطط الجداول الجامعية
                </span>
              </span>
            </button>

            <nav className="hidden md:flex items-center gap-1 text-xs font-semibold text-slate-600 dark:text-slate-300">
              <button
                type="button"
                onClick={() => setIsBannerModalOpen(true)}
                className="h-9 px-3 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white inline-flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer"
              >
                <UploadCloud className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                <span>استيراد من بانر</span>
              </button>
              <button
                type="button"
                onClick={handleExportJson}
                className="h-9 px-3 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white inline-flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>نسخة احتياطية</span>
              </button>
              <button
                type="button"
                onClick={handleRequestReset}
                className="h-9 px-3 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white inline-flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>مسح الجدول</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsRevisitingWelcome(true);
                  window.scrollTo({ top: 0 });
                }}
                className="h-9 px-3 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white inline-flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer"
              >
                <span>المقدمة</span>
              </button>
            </nav>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsBannerModalOpen(true)}
              className="md:hidden h-9 px-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <UploadCloud className="w-4 h-4" />
              <span>استيراد</span>
            </button>
            {courses.length > 0 && (
              <button
                type="button"
                onClick={handleRequestReset}
                className="md:hidden h-9 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold whitespace-nowrap cursor-pointer"
              >
                مسح الجدول
              </button>
            )}
            <button
              type="button"
              onClick={() => setDarkMode((v) => !v)}
              aria-label={darkMode ? 'تفعيل الوضع النهاري' : 'تفعيل الوضع الليلي'}
              className="h-9 px-2.5 sm:px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer"
            >
              {darkMode ? (
                <>
                  <Sun className="w-4 h-4 text-amber-400" />
                  <span className="hidden sm:inline">نهاري</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-slate-600" />
                  <span className="hidden sm:inline">ليلي</span>
                </>
              )}
            </button>
          </div>
        </div>
        {confirmingReset && (
          <div className="border-t border-rose-200 dark:border-rose-900/60 bg-rose-50/90 dark:bg-rose-950/40 px-4 sm:px-6 py-2.5">
            <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-rose-900 dark:text-rose-200">
                هل تريد مسح جميع المقررات المختارة وإعادة ضبط القيود؟
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleConfirmReset}
                  className="h-8 px-3 rounded-md bg-rose-600 hover:bg-rose-700 text-white font-semibold whitespace-nowrap cursor-pointer"
                >
                  نعم، امسح الجدول
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmingReset(false)}
                  className="h-8 px-3 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 font-semibold whitespace-nowrap cursor-pointer"
                >
                  إلغاء
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Workspace */}
      <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 py-5 flex flex-col lg:flex-row items-start gap-5">
        <CourseSidebar
          courseBank={courseBank}
          courses={courses}
          offDays={offDays}
          minTime={minTime}
          maxTime={maxTime}
          sortBy={sortBy}
          excludeClosed={excludeClosed}
          preventSameDayExams={preventSameDayExams}
          onToggleCourseEnabled={handleToggleCourseEnabled}
          onToggleCourseExpanded={handleToggleCourseExpanded}
          onRemoveCourse={handleRemoveCourse}
          onAddCourseFromBank={handleAddCourseFromBank}
          onTogglePinCrn={handleTogglePinCrn}
          onToggleExcludeCrn={handleToggleExcludeCrn}
          onToggleOffDay={handleToggleOffDay}
          onChangeMinTime={(val) => {
            setMinTime(val);
            if (Number(val) >= Number(maxTime)) {
              setMaxTime(String(Math.min(1320, Number(val) + 60)));
            }
            setCurrentScheduleIdx(0);
          }}
          onChangeMaxTime={(val) => {
            setMaxTime(val);
            if (Number(val) <= Number(minTime)) {
              setMinTime(String(Math.max(420, Number(val) - 60)));
            }
            setCurrentScheduleIdx(0);
          }}
          onChangeSortBy={(val) => {
            setSortBy(val);
            setCurrentScheduleIdx(0);
          }}
          onToggleExcludeClosed={() => {
            setExcludeClosed((v) => !v);
            setCurrentScheduleIdx(0);
          }}
          onTogglePreventSameDayExams={() => {
            setPreventSameDayExams((v) => !v);
            setCurrentScheduleIdx(0);
          }}
          onOpenBannerImport={() => setIsBannerModalOpen(true)}
          onUpdateSectionFinal={handleUpdateSectionFinal}
          openBankSignal={openBankSignal}
        />

        {/* Schedule & AI Main Area (appears first on mobile) */}
        <div className="order-1 lg:order-2 flex-1 min-w-0 w-full space-y-4">
          {/* 1. AI Schedule Assistant Bar */}
          <AiAssistantBar
            currentState={{
              offDays,
              minTime,
              maxTime,
              sortBy,
              excludeClosed,
              preventSameDayExams,
            }}
            onApplyPreferences={handleApplyAiPreferences}
          />

          {/* Navigator Bar */}
          <div className="no-print rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3.5 sm:px-4 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5 text-sm">
              <span className="font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                {schedules.length > 0
                  ? `تم إيجاد ${schedules.length}${truncated ? '+' : ''} جدول متوافق`
                  : '0 جداول متوافقة'}
              </span>
              {schedules.length > 0 && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const num = Number(jumpInput);
                    if (Number.isFinite(num)) {
                      const clamped = Math.min(
                        Math.max(1, Math.round(num)),
                        schedules.length
                      );
                      setCurrentScheduleIdx(clamped - 1);
                      setJumpInput(String(clamped));
                    }
                  }}
                  className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 tabular-nums"
                >
                  <span>عرض</span>
                  <input
                    type="number"
                    min={1}
                    max={schedules.length}
                    value={jumpInput}
                    onChange={(e) => setJumpInput(e.target.value)}
                    onBlur={() => {
                      const num = Number(jumpInput);
                      if (Number.isFinite(num) && num >= 1) {
                        const clamped = Math.min(
                          Math.max(1, Math.round(num)),
                          schedules.length
                        );
                        setCurrentScheduleIdx(clamped - 1);
                        setJumpInput(String(clamped));
                      } else {
                        setJumpInput(String(safeIdx + 1));
                      }
                    }}
                    aria-label="رقم الجدول المعروض"
                    className="w-14 h-7 px-1.5 text-center rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono text-xs font-semibold text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
                  />
                  <span>من {schedules.length}</span>
                </form>
              )}
            </div>

            {schedules.length > 0 && currentSchedule && (
              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={safeIdx <= 0}
                    onClick={() => setCurrentScheduleIdx((i) => Math.max(0, i - 1))}
                    aria-label="الجدول السابق"
                    title="السابق (سهم يمين)"
                    className="h-9 w-9 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 flex items-center justify-center cursor-pointer disabled:cursor-not-allowed"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    disabled={safeIdx >= schedules.length - 1}
                    onClick={() =>
                      setCurrentScheduleIdx((i) =>
                        Math.min(schedules.length - 1, i + 1)
                      )
                    }
                    aria-label="الجدول التالي"
                    title="التالي (سهم يسار)"
                    className="h-9 w-9 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 flex items-center justify-center cursor-pointer disabled:cursor-not-allowed"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => void handleCopyAllCrns()}
                  className="h-9 px-3.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                >
                  {copiedAllCrns ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>تم نسخ الأرقام المرجعية</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>نسخ أرقام الشعب</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => void handleSaveScheduleImage()}
                  disabled={imageExportState === 'exporting'}
                  className="h-9 px-3.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer disabled:cursor-wait"
                >
                  {imageExportState === 'saved' ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>تم حفظ الصورة</span>
                    </>
                  ) : (
                    <>
                      <ImageDown className="w-3.5 h-3.5" />
                      <span>
                        {imageExportState === 'exporting'
                          ? 'جاري تجهيز الصورة...'
                          : 'حفظ كصورة'}
                      </span>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>

          {lastExcludedToast && (
            <div className="no-print rounded-xl border border-indigo-200 dark:border-indigo-800/70 bg-indigo-50/70 dark:bg-indigo-950/40 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-indigo-950 dark:text-indigo-200">
              <span>
                تم استبعاد الشعبة{' '}
                <strong className="font-mono">{lastExcludedToast.crn}</strong> (
                {lastExcludedToast.courseTitle}) والانتقال لأقرب خطة بديلة متوافقة.
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleUndoQuickExclude}
                  className="px-2.5 py-1 rounded-md bg-white dark:bg-slate-900 border border-indigo-200 dark:border-indigo-700 text-indigo-700 dark:text-indigo-300 font-semibold inline-flex items-center gap-1 hover:bg-indigo-100/60 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <Undo2 className="w-3.5 h-3.5" />
                  <span>تراجع</span>
                </button>
                <button
                  type="button"
                  onClick={() => setLastExcludedToast(null)}
                  className="text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 px-1.5 py-1 cursor-pointer"
                >
                  إخفاء
                </button>
              </div>
            </div>
          )}

          {/* Schedule Content / Onboarding Guide / Conflict Explainer */}
          {courses.length === 0 ? (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-8 space-y-6">
              <div className="max-w-2xl mx-auto text-center space-y-2.5">
                <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mx-auto">
                  <CalendarRange className="w-6 h-6" aria-hidden="true" />
                </div>
                <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-slate-100">
                  أهلاً بك في خُطّة — خطّط جدولك في 3 خطوات
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  أداة ذكية لبناء جدولك الجامعي، فحص تعارض المحاضرات والاختبارات
                  النهائية، واختيار أفضل الشعب المتاحة لنظام بانر.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-3 text-right">
                <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-4 space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-md bg-indigo-600 text-white text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                      1
                    </span>
                    <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100">
                      أضف مقرراتك
                    </h3>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    اختر موادك من المخزن المدمج ({courseBank.length} مقرراً) أو
                    ارفع لقطة شاشة/PDF من نظام بانر لاستخراج الشعب تلقائياً.
                  </p>
                </div>

                <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-4 space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-md bg-indigo-600 text-white text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                      2
                    </span>
                    <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100">
                      حدّد قيودك ورغبتك
                    </h3>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    اختر أيام الإجازة (الأوف) وأوقات الدوام، أو اكتب رغبتك بالعامية
                    للمساعد الذكي بالأعلى ليضبطها عنك فوراً.
                  </p>
                </div>

                <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-4 space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-md bg-indigo-600 text-white text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                      3
                    </span>
                    <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100">
                      اعتمد وبدّل بمرونة
                    </h3>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    تصفح الجداول المتوافقة، اضغط على أي محاضرة لرؤية الشعب
                    البديلة والمقاعد، وانسخ الأرقام المرجعية للتسجيل في بانر.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setOpenBankSignal((n) => n + 1);
                    setTimeout(() => {
                      document
                        .getElementById('courses-sidebar-card')
                        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }, 50);
                  }}
                  className="h-10 px-4 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>اختر مقرراتك من المخزن ({courseBank.length})</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsBannerModalOpen(true)}
                  className="h-10 px-4 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer"
                >
                  <UploadCloud className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                  <span>استيراد من بانر (صورة / PDF / JSON)</span>
                </button>
                <button
                  type="button"
                  onClick={handleLoadDemoSample}
                  className="h-10 px-3.5 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800 inline-flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>تجربة مثال جاهز</span>
                </button>
              </div>
            </div>
          ) : enabledCount === 0 ? (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center space-y-3">
              <div className="w-11 h-11 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 flex items-center justify-center mx-auto">
                <BookOpen className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                فعّل مقرراً واحداً على الأقل
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                لديك {courses.length} مقررات في القائمة لكنها معطّلة حالياً.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCourses((prev) =>
                    prev.map((c) => ({ ...c, enabled: true }))
                  );
                  setCurrentScheduleIdx(0);
                }}
                className="h-9 px-4 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold cursor-pointer"
              >
                تفعيل جميع المقررات
              </button>
            </div>
          ) : schedules.length === 0 ? (
            <ConflictExplainerPanel
              courses={courses}
              constraints={{
                offDays,
                minTime,
                maxTime,
                excludeClosed,
                preventSameDayExams,
              }}
              onApplySuggestion={handleApplyConflictSuggestion}
            />
          ) : currentSchedule ? (
            <>
              <WeeklyTimetable
                schedule={currentSchedule}
                courses={courses}
                offDays={offDays}
                constraints={{
                  minTime: Number(minTime),
                  maxTime: Number(maxTime),
                  excludeClosed,
                  preventSameDayExams,
                }}
                onUpdateSectionFinal={handleUpdateSectionFinal}
                onBulkAssignFinalsWeek={handleBulkAssignFinalsWeek}
                onQuickExcludeCrn={handleQuickExcludeCrn}
                onSelectAlternativeSection={handleSelectAlternativeSection}
              />

              {/* Selected CRNs Summary Strip (collapsible, always visible in print) */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setIsSummaryExpanded((v) => !v)}
                  aria-expanded={isSummaryExpanded}
                  className="w-full px-4 py-3 flex items-center justify-between gap-3 text-right hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors cursor-pointer"
                >
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 min-w-0">
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-200 whitespace-nowrap">
                      ملخص الشعب المختارة للتسجيل في بانر (
                      {currentSchedule.items.length} شعب)
                    </span>
                    {!isSummaryExpanded && (
                      <span className="no-print text-[11px] font-mono tabular-nums text-indigo-600 dark:text-indigo-400 truncate">
                        {currentSchedule.items
                          .map((i) => i.section.crn)
                          .join(' · ')}
                      </span>
                    )}
                  </div>
                  <span className="no-print text-xs font-semibold text-slate-500 dark:text-slate-400 inline-flex items-center gap-1 shrink-0">
                    <span>{isSummaryExpanded ? 'طي' : 'عرض التفاصيل'}</span>
                    {isSummaryExpanded ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </span>
                </button>
                <div
                  className={`${
                    isSummaryExpanded ? 'grid' : 'hidden print:grid'
                  } gap-2 sm:grid-cols-2 xl:grid-cols-3 px-4 pb-4 pt-3 border-t border-slate-100 dark:border-slate-800/80`}
                >
                  {currentSchedule.items.map((item) => {
                    const final = item.section.finals[0];
                    const seat = parseSeatInfo(
                      item.section.status,
                      item.section.isClosed
                    );
                    const colors = resolveColorClasses(item.color);
                    return (
                      <div
                        key={`${item.courseCode}-${item.courseTitle}-${item.section.crn}`}
                        className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3 py-2.5 text-xs"
                      >
                        <div className="flex items-start gap-2 min-w-0">
                          <span
                            className={`w-1.5 h-9 rounded-sm shrink-0 mt-0.5 ${colors.badge}`}
                            aria-hidden="true"
                          />
                          <div className="min-w-0 space-y-0.5">
                            <div className="font-semibold text-slate-900 dark:text-slate-100 truncate">
                              {item.courseTitle}
                            </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                            رمز {item.courseCode}
                            {seat ? (
                              <span
                                className={
                                  seat.remaining === 0
                                    ? ' text-rose-600 dark:text-rose-400 font-semibold'
                                    : seat.remaining <= 5
                                    ? ' text-amber-600 dark:text-amber-400 font-semibold'
                                    : ''
                                }
                              >
                                {' '}
                                · {seat.remaining}/{seat.capacity} مقعد
                              </span>
                            ) : item.section.isClosed ? (
                              ' · مغلقة'
                            ) : (
                              ' · مفتوحة'
                            )}
                          </div>
                          {final && (
                            <div className="text-xs font-medium text-slate-700 dark:text-slate-300 tabular-nums pt-0.5">
                              فاينل: {dayLabel(final.day)}
                              {final.date
                                ? ` · ${formatReadableDate(final.date)}`
                                : ''}{' '}
                              · {formatMinutes(final.startMin)}–
                              {formatMinutes(final.endMin)}
                            </div>
                          )}
                          </div>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => void handleCopySingleCrn(item.section.crn)}
                            title="نسخ الرقم المرجعي"
                            className="h-7 px-2 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 font-mono tabular-nums font-bold text-indigo-600 dark:text-indigo-400 inline-flex items-center gap-1 cursor-pointer"
                          >
                            <span>{item.section.crn}</span>
                            {copiedItemCrn === item.section.crn ? (
                              <Check className="w-3 h-3 text-emerald-600" />
                            ) : (
                              <Copy className="w-3 h-3 opacity-60" />
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              handleQuickExcludeCrn(
                                getCourseKey({
                                  code: item.courseCode,
                                  title: item.courseTitle,
                                }),
                                item.section.crn,
                                item.courseTitle
                              )
                            }
                            title="امتلأت الشعبة — استبعاد وعرض خطة بديلة"
                            className="no-print h-7 px-2 rounded-md border border-rose-200 dark:border-rose-800/70 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer"
                          >
                            <Ban className="w-3 h-3" />
                            <span>امتلأت (بديل)</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </>
          ) : null}
        </div>
      </main>

      {/* Banner Import Modal */}
      <BannerImportModal
        isOpen={isBannerModalOpen}
        onClose={() => setIsBannerModalOpen(false)}
        onMergeSections={handleMergeScrapedSections}
        onImportFullBackup={handleImportFullBackup}
        onExportBackup={handleExportJson}
      />
    </div>
  );
}
