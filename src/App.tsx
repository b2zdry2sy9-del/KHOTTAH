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
  Printer,
  BookOpen,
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
  generateSchedules,
  getCourseKey,
  mergeScrapedSectionsIntoBank,
} from './utils/scheduleEngine';
import { AiAssistantBar } from './components/AiAssistantBar';
import { ConflictExplainerPanel } from './components/ConflictExplainerPanel';
import { BannerImportModal } from './components/BannerImportModal';
import { WeeklyTimetable } from './components/WeeklyTimetable';
import { CourseSidebar } from './components/CourseSidebar';

const STORAGE_KEY = 'khutta_schedule_state_v9';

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
  const [isBannerModalOpen, setIsBannerModalOpen] = useState(false);
  const [copiedAllCrns, setCopiedAllCrns] = useState(false);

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

  const handleResetDefault = () => {
    setCourseBank(DEFAULT_COURSE_BANK);
    setCourses(INITIAL_COURSES);
    setOffDays([]);
    setMinTime('420');
    setMaxTime('780');
    setSortBy('early');
    setExcludeClosed(false);
    setPreventSameDayExams(true);
    setCurrentScheduleIdx(0);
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

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      {/* Top Bar */}
      <header className="no-print sticky top-0 z-30 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xs">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-6 min-w-0">
            <a
              href="/"
              className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0"
            >
              خُطّة
            </a>
            <nav className="hidden md:flex items-center gap-5 text-sm font-medium text-slate-600 dark:text-slate-400">
              <button
                type="button"
                onClick={() => setIsBannerModalOpen(true)}
                className="hover:text-slate-900 dark:hover:text-white whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                استيراد من بانر
              </button>
              <button
                type="button"
                onClick={handleExportJson}
                className="hover:text-slate-900 dark:hover:text-white whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                تصدير نسخة
              </button>
              <button
                type="button"
                onClick={handleResetDefault}
                className="hover:text-slate-900 dark:hover:text-white whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                استعادة الافتراضي
              </button>
            </nav>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsBannerModalOpen(true)}
              className="md:hidden h-9 px-3 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <UploadCloud className="w-4 h-4" />
              <span>استيراد</span>
            </button>
            <button
              type="button"
              onClick={handleExportJson}
              title="تصدير نسخة JSON"
              className="md:hidden p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 cursor-pointer"
            >
              <Download className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleResetDefault}
              title="استعادة المخزن والقيود الافتراضية"
              className="md:hidden p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setDarkMode((v) => !v)}
              aria-label={darkMode ? 'تفعيل الوضع النهاري' : 'تفعيل الوضع الليلي'}
              className="h-9 px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer"
            >
              {darkMode ? (
                <>
                  <Sun className="w-4 h-4 text-amber-400" />
                  <span>نهاري</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-slate-600" />
                  <span>ليلي</span>
                </>
              )}
            </button>
          </div>
        </div>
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
        />

        {/* Schedule & AI Main Area */}
        <div className="flex-1 min-w-0 w-full space-y-4">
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
          <div className="no-print rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 text-sm">
              <span className="font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                {schedules.length > 0
                  ? `تم إيجاد ${schedules.length}${truncated ? '+' : ''} جدول متوافق`
                  : '0 جداول متوافقة'}
              </span>
              {schedules.length > 0 && (
                <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  عرض {safeIdx + 1} من {schedules.length}
                </span>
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
                  onClick={() => window.print()}
                  className="h-9 px-3 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>طباعة</span>
                </button>
              </div>
            )}
          </div>

          {/* Schedule Content / Conflict Explainer / Empty State */}
          {enabledCount === 0 ? (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-10 text-center space-y-3">
              <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 flex items-center justify-center mx-auto">
                <BookOpen className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                اختر مقرراً واحداً على الأقل
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                فعّل المقررات المطلوبة من القائمة الجانبية أو أضف مقررات جديدة من
                المخزن أو نظام بانر لتوليد الجداول المتوافقة.
              </p>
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
                offDays={offDays}
                onUpdateSectionFinal={handleUpdateSectionFinal}
                onBulkAssignFinalsWeek={handleBulkAssignFinalsWeek}
              />

              {/* Selected CRNs Summary Strip */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
                <div className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-2.5">
                  ملخص الشعب المختارة للتسجيل في بانر
                </div>
                <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
                  {currentSchedule.items.map((item) => {
                    const final = item.section.finals[0];
                    return (
                      <div
                        key={`${item.courseCode}-${item.courseTitle}-${item.section.crn}`}
                        className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-xs"
                      >
                        <div className="min-w-0 space-y-0.5">
                          <div className="font-semibold text-slate-900 dark:text-slate-100 truncate">
                            {item.courseTitle}
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                            رمز {item.courseCode}
                            {item.section.isClosed ? ' · مغلقة' : ' · مفتوحة'}
                          </div>
                          {final && (
                            <div className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                              فاينل: {dayLabel(final.day)}
                              {final.date ? ` · ${final.date}` : ''} ·{' '}
                              {formatMinutes(final.startMin)}
                            </div>
                          )}
                        </div>
                        <span className="font-mono tabular-nums font-bold text-indigo-600 dark:text-indigo-400 shrink-0">
                          {item.section.crn}
                        </span>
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
      />
    </div>
  );
}
