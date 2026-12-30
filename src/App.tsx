import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Copy,
  Check,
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
  Star,
  AlertTriangle,
  User,
  Lock,
  Pencil,
  Columns2,
  Link2,
} from 'lucide-react';
import { DEFAULT_COURSE_BANK, INITIAL_COURSES } from './data/defaultCourseBank';
import {
  loadActiveStudyPlanId,
  loadCompletedPlanCodesForPlan,
  saveActiveStudyPlanId,
  saveCompletedPlanCodesForPlan,
} from './data/shariaStudyPlan';
import type {
  AIPreferencesResult,
  BankCourse,
  BlockedTimeSlot,
  CampusType,
  ConflictSuggestion,
  Course,
  CourseColor,
  DayCode,
  FinalExam,
  GeneratedSchedule,
  ScrapedSectionInput,
  SortBy,
} from './types/schedule';
import {
  CAMPUS_STORAGE_KEY,
  autoFitCoursesFromBank,
  dayLabel,
  ensureDistinctCourseColors,
  filterCoursesByCampus,
  findMatchingInstructorName,
  formatMinutes,
  formatReadableDate,
  generateSchedules,
  getCourseKey,
  instructorMatches,
  isScheduleCompatible,
  mergeScrapedSectionsIntoBank,
  parseSeatInfo,
  resolveColorClasses,
} from './utils/scheduleEngine';
import { syncWithDefaultBank } from './utils/bankSync';
import type { AiCourseContextItem } from './components/AiAssistantBar';
import { ConflictExplainerPanel } from './components/ConflictExplainerPanel';
import { WeeklyTimetable } from './components/WeeklyTimetable';
import { CourseSidebar } from './components/CourseSidebar';
import { WorkspaceHeader } from './components/WorkspaceHeader';
import { WelcomePage } from './components/WelcomePage';
import { KhuttaLogo } from './components/KhuttaLogo';
import { XAccountLink } from './components/XAccountLink';
import { OfflineIndicator } from './components/OfflineIndicator';
import { VersionBadge } from './components/VersionBadge';
import {
  OnboardingTour,
  ONBOARDING_TOUR_STORAGE_KEY,
} from './components/OnboardingTour';
import {
  APP_VERSION,
  CHANGELOG_ENTRIES,
  DATA_LAST_UPDATED_LABEL,
  LAST_SEEN_VERSION_STORAGE_KEY,
} from './version';
import {
  applyAppTheme,
  loadSavedAppThemeForCampus,
  saveAppThemeForCampus,
  type AppThemeId,
} from './themes';

const LazyCourseCatalogModal = lazy(() =>
  import('./components/CourseCatalogModal').then((m) => ({
    default: m.CourseCatalogModal,
  }))
);

const LazyInstructorScheduleModal = lazy(() =>
  import('./components/InstructorScheduleModal').then((m) => ({
    default: m.InstructorScheduleModal,
  }))
);

const LazyStudyPlanModal = lazy(() =>
  import('./components/StudyPlanModal').then((m) => ({
    default: m.StudyPlanModal,
  }))
);

const LazyExportScheduleModal = lazy(() =>
  import('./components/ExportScheduleModal').then((m) => ({
    default: m.ExportScheduleModal,
  }))
);

const LazyAiConnectModal = lazy(() =>
  import('./components/AiConnectModal').then((m) => ({
    default: m.AiConnectModal,
  }))
);

const LazyWhatsNewModal = lazy(() =>
  import('./components/WhatsNewModal').then((m) => ({
    default: m.WhatsNewModal,
  }))
);

const LazyCompareFavoritesModal = lazy(() =>
  import('./components/CompareFavoritesModal').then((m) => ({
    default: m.CompareFavoritesModal,
  }))
);

const LazyAiAssistantBar = __ENABLE_OWNER_TOOLS__
  ? lazy(() =>
      import('./components/AiAssistantBar').then((m) => ({
        default: m.AiAssistantBar,
      }))
    )
  : null;

const LazyBannerImportModal = __ENABLE_OWNER_TOOLS__
  ? lazy(() =>
      import('./components/BannerImportModal').then((m) => ({
        default: m.BannerImportModal,
      }))
    )
  : null;

const LazyOwnerUnlockModal = __ENABLE_OWNER_TOOLS__
  ? lazy(() =>
      import('./components/OwnerUnlockModal').then((m) => ({
        default: m.OwnerUnlockModal,
      }))
    )
  : null;

const STORAGE_KEY = 'khutta_schedule_state_v10';

interface PersistedState {
  courseBank: BankCourse[];
  courses: Course[];
  offDays: DayCode[];
  blockedTimes?: BlockedTimeSlot[];
  excludedInstructors?: string[];
  minTime: string;
  maxTime: string;
  sortBy: SortBy;
  excludeClosed: boolean;
  preventSameDayExams: boolean;
  mergeIdenticalSections?: boolean;
  favoriteSchedules?: GeneratedSchedule[];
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
        const syncedBank = syncWithDefaultBank(parsed.courseBank, true);
        const syncedCourses = ensureDistinctCourseColors(
          syncWithDefaultBank(parsed.courses, false)
        );
        return {
          courseBank: syncedBank,
          courses: syncedCourses,
          offDays: Array.isArray(parsed.offDays) ? parsed.offDays : [],
          blockedTimes: Array.isArray(parsed.blockedTimes)
            ? parsed.blockedTimes
            : [],
          excludedInstructors: Array.isArray(parsed.excludedInstructors)
            ? parsed.excludedInstructors.filter((x): x is string => typeof x === 'string' && x.trim().length > 0)
            : [],
          minTime: parsed.minTime || '420',
          maxTime: parsed.maxTime || '780',
          sortBy: parsed.sortBy || 'early',
          excludeClosed: Boolean(parsed.excludeClosed),
          preventSameDayExams:
            typeof parsed.preventSameDayExams === 'boolean'
              ? parsed.preventSameDayExams
              : true,
          mergeIdenticalSections:
            typeof parsed.mergeIdenticalSections === 'boolean'
              ? parsed.mergeIdenticalSections
              : true,
          favoriteSchedules: Array.isArray(parsed.favoriteSchedules)
            ? parsed.favoriteSchedules.map((fav) => ({
                ...fav,
                items: ensureDistinctCourseColors(fav.items),
              }))
            : [],
          currentScheduleIdx: Number(parsed.currentScheduleIdx) || 0,
          darkMode: Boolean(parsed.darkMode),
          hasSeenWelcome:
            typeof parsed.hasSeenWelcome === 'boolean'
              ? parsed.hasSeenWelcome
              : syncedCourses.length > 0,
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
    blockedTimes: [],
    excludedInstructors: [],
    minTime: '420',
    maxTime: '780',
    sortBy: 'early',
    excludeClosed: false,
    preventSameDayExams: true,
    mergeIdenticalSections: true,
    favoriteSchedules: [],
    currentScheduleIdx: 0,
    darkMode: false,
    hasSeenWelcome: false,
  };
}

export default function App() {
  const initial = useMemo(() => loadInitialState(), []);

  const [courseBank, setCourseBank] = useState<BankCourse[]>(initial.courseBank);
  const [courses, setCourses] = useState<Course[]>(initial.courses);
  const [selectedCampus, setSelectedCampus] = useState<CampusType>(() => {
    try {
      const saved = localStorage.getItem(CAMPUS_STORAGE_KEY);
      if (saved === 'male' || saved === 'female') return saved;
    } catch {
      // ignore storage errors
    }
    return 'male';
  });
  const handleChangeCampus = useCallback((next: CampusType) => {
    setSelectedCampus(next);
    setAccentTheme(loadSavedAppThemeForCampus(next));
    setScheduleFilter('all');
    setFavoriteIdx(0);
    setCurrentScheduleIdx(0);
    try {
      localStorage.setItem(CAMPUS_STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  }, []);
  const campusCourseBank = useMemo(
    () => filterCoursesByCampus(courseBank, selectedCampus),
    [courseBank, selectedCampus]
  );
  const campusCourses = useMemo(
    () => filterCoursesByCampus(courses, selectedCampus),
    [courses, selectedCampus]
  );
  const [offDays, setOffDays] = useState<DayCode[]>(initial.offDays);
  const [blockedTimes, setBlockedTimes] = useState<BlockedTimeSlot[]>(
    initial.blockedTimes ?? []
  );
  const [excludedInstructors, setExcludedInstructors] = useState<string[]>(
    initial.excludedInstructors ?? []
  );
  const [minTime, setMinTime] = useState<string>(initial.minTime);
  const [maxTime, setMaxTime] = useState<string>(initial.maxTime);
  const [sortBy, setSortBy] = useState<SortBy>(initial.sortBy);
  const [excludeClosed, setExcludeClosed] = useState<boolean>(
    initial.excludeClosed
  );
  const [preventSameDayExams, setPreventSameDayExams] = useState<boolean>(
    initial.preventSameDayExams
  );
  const [mergeIdenticalSections, setMergeIdenticalSections] = useState<boolean>(
    initial.mergeIdenticalSections ?? true
  );
  const [favoriteSchedules, setFavoriteSchedules] = useState<GeneratedSchedule[]>(
    initial.favoriteSchedules ?? []
  );
  const [scheduleFilter, setScheduleFilter] = useState<'all' | 'favorites'>(
    'all'
  );
  const [favoriteIdx, setFavoriteIdx] = useState<number>(0);
  const [editingFavoriteId, setEditingFavoriteId] = useState<string | null>(
    null
  );
  const [favoriteLabelDraft, setFavoriteLabelDraft] = useState<string>('');
  const [isCompareFavoritesOpen, setIsCompareFavoritesOpen] = useState(false);
  const [currentScheduleIdx, setCurrentScheduleIdx] = useState<number>(
    initial.currentScheduleIdx
  );
  const [darkMode, setDarkMode] = useState<boolean>(Boolean(initial.darkMode));
  const [accentTheme, setAccentTheme] = useState<AppThemeId>(() =>
    loadSavedAppThemeForCampus(selectedCampus)
  );
  const handleChangeAccentTheme = useCallback(
    (nextTheme: AppThemeId) => {
      setAccentTheme(nextTheme);
      saveAppThemeForCampus(selectedCampus, nextTheme);
    },
    [selectedCampus]
  );
  const [hasSeenWelcome, setHasSeenWelcome] = useState<boolean>(
    Boolean(initial.hasSeenWelcome)
  );
  const [isRevisitingWelcome, setIsRevisitingWelcome] = useState(false);
  const [isBannerModalOpen, setIsBannerModalOpen] = useState(false);
  const [isCatalogModalOpen, setIsCatalogModalOpen] = useState(false);
  const [isInstructorModalOpen, setIsInstructorModalOpen] = useState(false);
  const [isStudyPlanModalOpen, setIsStudyPlanModalOpen] = useState(false);
  const [activeStudyPlanId, setActiveStudyPlanId] = useState<string>(() =>
    loadActiveStudyPlanId()
  );
  const [completedPlanCodes, setCompletedPlanCodes] = useState<Set<string>>(() =>
    loadCompletedPlanCodesForPlan(loadActiveStudyPlanId())
  );
  const handleChangeStudyPlan = useCallback((planId: string) => {
    setActiveStudyPlanId(planId);
    saveActiveStudyPlanId(planId);
    setCompletedPlanCodes(loadCompletedPlanCodesForPlan(planId));
  }, []);
  const handleToggleCompletedPlanCode = useCallback(
    (code: string) => {
      setCompletedPlanCodes((prev) => {
        const next = new Set(prev);
        if (next.has(code)) next.delete(code);
        else next.add(code);
        saveCompletedPlanCodesForPlan(activeStudyPlanId, next);
        return next;
      });
    },
    [activeStudyPlanId]
  );
  const handleMergeCompletedPlanCodes = useCallback(
    (codes: string[]) => {
      if (codes.length === 0) return;
      setCompletedPlanCodes((prev) => {
        const next = new Set(prev);
        for (const c of codes) next.add(c);
        saveCompletedPlanCodesForPlan(activeStudyPlanId, next);
        return next;
      });
    },
    [activeStudyPlanId]
  );
  const handleResetCompletedPlanCodes = useCallback(() => {
    const empty = new Set<string>();
    setCompletedPlanCodes(empty);
    saveCompletedPlanCodesForPlan(activeStudyPlanId, empty);
  }, [activeStudyPlanId]);
  const [pendingInstructorKey, setPendingInstructorKey] = useState<string | null>(null);
  const handleConsumeInitialInstructor = useCallback(() => {
    setPendingInstructorKey(null);
  }, []);
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(false);
  const [isWhatsNewOpen, setIsWhatsNewOpen] = useState(false);
  const hasAutoLaunchedTourRef = useRef(false);
  const hasCheckedWhatsNewRef = useRef(false);
  const [copiedAllCrns, setCopiedAllCrns] = useState(false);
  const [copiedShareLink, setCopiedShareLink] = useState(false);
  const [copiedItemCrn, setCopiedItemCrn] = useState<string | null>(null);
  const [isSummaryExpanded, setIsSummaryExpanded] = useState(false);
  const [confirmingReset, setConfirmingReset] = useState(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [isAiConnectModalOpen, setIsAiConnectModalOpen] = useState(false);
  const [jumpInput, setJumpInput] = useState('1');
  const [lastExcludedToast, setLastExcludedToast] = useState<{
    courseKey: string;
    crn: string;
    courseTitle: string;
  } | null>(null);
  const [actionNotice, setActionNotice] = useState<string | null>(null);
  const [ownerToken, setOwnerToken] = useState<string | null>(null);
  const [isOwnerUnlockOpen, setIsOwnerUnlockOpen] = useState(false);

  const isOwnerMode = __ENABLE_OWNER_TOOLS__ && Boolean(ownerToken);

  // Support ?owner=1 URL trigger and Ctrl/Cmd+Shift+K shortcut for Owner Mode (dev/full-stack only)
  useEffect(() => {
    if (!__ENABLE_OWNER_TOOLS__) return;
    const params = new URLSearchParams(window.location.search);
    if (params.get('owner') === '1') {
      setIsOwnerUnlockOpen(true);
      params.delete('owner');
      const nextSearch = params.toString();
      const nextUrl = `${window.location.pathname}${nextSearch ? `?${nextSearch}` : ''}${window.location.hash}`;
      window.history.replaceState({}, '', nextUrl);
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOwnerToken((prev) => {
          if (prev) {
            setIsBannerModalOpen(false);
            return null;
          }
          setIsOwnerUnlockOpen(true);
          return prev;
        });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Sync dark class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  // Launch interactive onboarding tour once on first workspace visit (when no modal is open)
  useEffect(() => {
    if (hasAutoLaunchedTourRef.current) return;
    if (!hasSeenWelcome || isRevisitingWelcome) return;
    if (
      isBannerModalOpen ||
      isCatalogModalOpen ||
      isInstructorModalOpen ||
      isStudyPlanModalOpen ||
      isExportModalOpen ||
      isAiConnectModalOpen ||
      isOnboardingOpen ||
      isWhatsNewOpen
    ) {
      return;
    }
    try {
      if (localStorage.getItem(ONBOARDING_TOUR_STORAGE_KEY) === '1') {
        hasAutoLaunchedTourRef.current = true;
        return;
      }
    } catch {
      hasAutoLaunchedTourRef.current = true;
      return;
    }
    const timer = window.setTimeout(() => {
      hasAutoLaunchedTourRef.current = true;
      setIsOnboardingOpen(true);
    }, 450);
    return () => window.clearTimeout(timer);
  }, [
    hasSeenWelcome,
    isRevisitingWelcome,
    isBannerModalOpen,
    isCatalogModalOpen,
    isInstructorModalOpen,
    isStudyPlanModalOpen,
    isExportModalOpen,
    isAiConnectModalOpen,
    isOnboardingOpen,
    isWhatsNewOpen,
  ]);

  // Show "What's New" once per version for returning users only (never stacked with the onboarding tour)
  useEffect(() => {
    if (hasCheckedWhatsNewRef.current) return;
    if (!hasSeenWelcome || isRevisitingWelcome) return;
    if (
      isBannerModalOpen ||
      isCatalogModalOpen ||
      isInstructorModalOpen ||
      isStudyPlanModalOpen ||
      isExportModalOpen ||
      isAiConnectModalOpen ||
      isOnboardingOpen ||
      isWhatsNewOpen
    ) {
      return;
    }

    const currentRelease =
      CHANGELOG_ENTRIES.find((e) => e.current) ?? CHANGELOG_ENTRIES[0];
    if (!currentRelease?.notifyUsers) {
      hasCheckedWhatsNewRef.current = true;
      return;
    }

    try {
      const doneTour = localStorage.getItem(ONBOARDING_TOUR_STORAGE_KEY) === '1';
      if (!doneTour) {
        // Brand-new users see the interactive tour instead of stacking two modals
        localStorage.setItem(LAST_SEEN_VERSION_STORAGE_KEY, APP_VERSION);
        hasCheckedWhatsNewRef.current = true;
        return;
      }
      const lastSeen = localStorage.getItem(LAST_SEEN_VERSION_STORAGE_KEY);
      if (lastSeen === APP_VERSION) {
        hasCheckedWhatsNewRef.current = true;
        return;
      }
    } catch {
      hasCheckedWhatsNewRef.current = true;
      return;
    }

    const timer = window.setTimeout(() => {
      hasCheckedWhatsNewRef.current = true;
      setIsWhatsNewOpen(true);
    }, 520);
    return () => window.clearTimeout(timer);
  }, [
    hasSeenWelcome,
    isRevisitingWelcome,
    isBannerModalOpen,
    isCatalogModalOpen,
    isInstructorModalOpen,
    isExportModalOpen,
    isAiConnectModalOpen,
    isOnboardingOpen,
    isWhatsNewOpen,
  ]);

  const handleCompleteOnboarding = () => {
    setIsOnboardingOpen(false);
    try {
      localStorage.setItem(ONBOARDING_TOUR_STORAGE_KEY, '1');
      localStorage.setItem(LAST_SEEN_VERSION_STORAGE_KEY, APP_VERSION);
    } catch {
      // ignore storage errors
    }
  };

  const handleCloseWhatsNew = () => {
    setIsWhatsNewOpen(false);
    try {
      localStorage.setItem(LAST_SEEN_VERSION_STORAGE_KEY, APP_VERSION);
    } catch {
      // ignore storage errors
    }
  };

  // Sync accent theme on <html>
  useEffect(() => {
    applyAppTheme(accentTheme);
  }, [accentTheme]);

  // Persist state
  useEffect(() => {
    try {
      const payload: PersistedState = {
        courseBank,
        courses,
        offDays,
        blockedTimes,
        excludedInstructors,
        minTime,
        maxTime,
        sortBy,
        excludeClosed,
        preventSameDayExams,
        mergeIdenticalSections,
        favoriteSchedules,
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
    blockedTimes,
    excludedInstructors,
    minTime,
    maxTime,
    sortBy,
    excludeClosed,
    preventSameDayExams,
    mergeIdenticalSections,
    favoriteSchedules,
    currentScheduleIdx,
    darkMode,
    hasSeenWelcome,
  ]);

  const { schedules, truncated } = useMemo(
    () =>
      generateSchedules(campusCourses, {
        offDays,
        blockedTimes,
        excludedInstructors,
        minTime: Number(minTime),
        maxTime: Number(maxTime),
        sortBy,
        excludeClosed,
        preventSameDayExams,
        mergeIdenticalSections,
      }),
    [
      campusCourses,
      offDays,
      blockedTimes,
      excludedInstructors,
      minTime,
      maxTime,
      sortBy,
      excludeClosed,
      preventSameDayExams,
      mergeIdenticalSections,
    ]
  );

  // Sync saved favorite schedules with live schedule objects and current course colors
  const resolvedFavorites = useMemo(() => {
    const byId = new Map(schedules.map((s) => [s.id, s]));
    const colorByKey = new Map(
      courses.map((c) => [getCourseKey(c), resolveColorClasses(c.color)])
    );
    return favoriteSchedules.map((fav) => {
      const live = byId.get(fav.id);
      if (live) return fav.label ? { ...live, label: fav.label } : live;
      const syncedItems = fav.items.map((item) => {
        const k = getCourseKey({ code: item.courseCode, title: item.courseTitle });
        const activeColor = colorByKey.get(k);
        return activeColor ? { ...item, color: activeColor } : item;
      });
      return {
        ...fav,
        items: ensureDistinctCourseColors(syncedItems),
      };
    });
  }, [favoriteSchedules, schedules, courses]);

  const favoriteIdSet = useMemo(
    () => new Set(favoriteSchedules.map((f) => f.id)),
    [favoriteSchedules]
  );

  const displayedSchedules =
    scheduleFilter === 'favorites' ? resolvedFavorites : schedules;

  const activeRawIdx =
    scheduleFilter === 'favorites' ? favoriteIdx : currentScheduleIdx;

  const setActiveScheduleIdx = (updater: number | ((prev: number) => number)) => {
    if (scheduleFilter === 'favorites') {
      setFavoriteIdx(updater);
    } else {
      setCurrentScheduleIdx(updater);
    }
  };

  // Clamp index when displayed schedules count changes
  const safeIdx =
    displayedSchedules.length > 0
      ? Math.min(activeRawIdx, displayedSchedules.length - 1)
      : 0;
  const currentSchedule = displayedSchedules[safeIdx] ?? null;
  const enabledCount = courses.filter((c) => c.enabled).length;

  const isCurrentFavorite = Boolean(
    currentSchedule && favoriteIdSet.has(currentSchedule.id)
  );

  const isCurrentCompatible = useMemo(() => {
    if (!currentSchedule) return true;
    if (scheduleFilter === 'all') return true;
    return isScheduleCompatible(currentSchedule, courses, {
      offDays,
      blockedTimes,
      excludedInstructors,
      minTime: Number(minTime),
      maxTime: Number(maxTime),
      excludeClosed,
      preventSameDayExams,
    });
  }, [
    currentSchedule,
    scheduleFilter,
    courses,
    offDays,
    blockedTimes,
    excludedInstructors,
    minTime,
    maxTime,
    excludeClosed,
    preventSameDayExams,
  ]);

  const currentFavoriteEntry = useMemo(
    () =>
      currentSchedule
        ? favoriteSchedules.find((f) => f.id === currentSchedule.id) ?? null
        : null,
    [favoriteSchedules, currentSchedule]
  );

  const handleRenameFavoriteSchedule = useCallback(
    (scheduleId: string, nextLabel: string) => {
      const cleaned = nextLabel.trim().slice(0, 40);
      setFavoriteSchedules((prev) =>
        prev.map((fav) =>
          fav.id === scheduleId
            ? { ...fav, label: cleaned || undefined }
            : fav
        )
      );
      setEditingFavoriteId(null);
      setFavoriteLabelDraft('');
    },
    []
  );

  const handleToggleFavoriteSchedule = (sched: GeneratedSchedule) => {
    const exists = favoriteSchedules.some((f) => f.id === sched.id);
    if (exists) {
      const next = favoriteSchedules.filter((f) => f.id !== sched.id);
      setFavoriteSchedules(next);
      if (editingFavoriteId === sched.id) {
        setEditingFavoriteId(null);
        setFavoriteLabelDraft('');
      }
      if (next.length === 0 && scheduleFilter === 'favorites') {
        setScheduleFilter('all');
      }
      return;
    }
    setFavoriteSchedules((prev) =>
      prev.some((f) => f.id === sched.id) ? prev : [...prev, sched]
    );
  };

  useEffect(() => {
    setJumpInput(String(safeIdx + 1));
  }, [safeIdx]);

  // Keyboard arrow navigation between schedules (RTL: ArrowRight=prev, ArrowLeft=next)
  useEffect(() => {
    if (
      displayedSchedules.length <= 1 ||
      isBannerModalOpen ||
      isCatalogModalOpen ||
      isInstructorModalOpen ||
      isStudyPlanModalOpen ||
      isExportModalOpen ||
      isAiConnectModalOpen ||
      isOnboardingOpen ||
      isWhatsNewOpen
    ) {
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        setActiveScheduleIdx((i) => Math.max(0, i - 1));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setActiveScheduleIdx((i) =>
          Math.min(displayedSchedules.length - 1, i + 1)
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    displayedSchedules.length,
    isBannerModalOpen,
    isCatalogModalOpen,
    isInstructorModalOpen,
    isStudyPlanModalOpen,
    isExportModalOpen,
    isAiConnectModalOpen,
    isOnboardingOpen,
    scheduleFilter,
  ]);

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

  const handleRemoveCourse = (courseKey: string) => {
    setCourses((prev) => prev.filter((c) => getCourseKey(c) !== courseKey));
    setCurrentScheduleIdx(0);
  };

  const handleChangeCourseColor = (courseKey: string, color: CourseColor) => {
    const resolved = resolveColorClasses(color);
    setCourses((prev) =>
      prev.map((c) => (getCourseKey(c) === courseKey ? { ...c, color: resolved } : c))
    );
    setCourseBank((prev) =>
      prev.map((b) => (getCourseKey(b) === courseKey ? { ...b, color: resolved } : b))
    );
  };

  const handleAddCourseFromBank = (bankCourse: BankCourse) => {
    const targetKey = getCourseKey(bankCourse);
    const fullCourse =
      courseBank.find((b) => getCourseKey(b) === targetKey) ?? bankCourse;
    setCourses((prev) => {
      if (prev.some((c) => getCourseKey(c) === targetKey)) return prev;
      return ensureDistinctCourseColors([
        ...prev,
        {
          ...fullCourse,
          enabled: true,
          expanded: false,
          pinnedCrn: null,
          excludedCrns: [],
        },
      ]);
    });
    setCurrentScheduleIdx(0);
  };

  const handlePinCourseSection = (bankCourse: BankCourse, crn: string) => {
    const targetKey = getCourseKey(bankCourse);
    setCourses((prev) => {
      const exists = prev.some((c) => getCourseKey(c) === targetKey);
      if (exists) {
        return prev.map((c) =>
          getCourseKey(c) === targetKey
            ? {
                ...c,
                enabled: true,
                pinnedCrn: crn,
                excludedCrns: c.excludedCrns.filter((x) => x !== crn),
              }
            : c
        );
      }
      return ensureDistinctCourseColors([
        ...prev,
        {
          ...bankCourse,
          enabled: true,
          expanded: false,
          pinnedCrn: crn,
          excludedCrns: [],
        },
      ]);
    });
    setScheduleFilter('all');
    setCurrentScheduleIdx(0);
    setActionNotice(`تم تثبيت شعبة ${crn} لمقرر ${bankCourse.title}`);
    setTimeout(() => {
      setActionNotice((prev) =>
        prev === `تم تثبيت شعبة ${crn} لمقرر ${bankCourse.title}` ? null : prev
      );
    }, 3200);
  };

  const handleAddBlockedTime = (slot: Omit<BlockedTimeSlot, 'id'>) => {
    const id = `blk-${Date.now().toString(36)}-${Math.random()
      .toString(36)
      .slice(2, 7)}`;
    setBlockedTimes((prev) => [...prev, { ...slot, id }]);
    setCurrentScheduleIdx(0);
  };

  const handleToggleBlockedTime = (id: string) => {
    setBlockedTimes((prev) =>
      prev.map((b) => (b.id === id ? { ...b, enabled: !b.enabled } : b))
    );
    setCurrentScheduleIdx(0);
  };

  const handleRemoveBlockedTime = (id: string) => {
    setBlockedTimes((prev) => prev.filter((b) => b.id !== id));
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

  const handleSetPreferredInstructor = (
    courseKey: string,
    instructor: string | null
  ) => {
    const cleaned = instructor?.trim() ? instructor.trim() : null;
    if (cleaned) {
      setExcludedInstructors((prev) =>
        prev.filter((x) => !instructorMatches(x, cleaned))
      );
    }
    setCourses((prev) =>
      prev.map((c) => {
        if (getCourseKey(c) !== courseKey) return c;
        let nextPinned = c.pinnedCrn;
        if (cleaned && nextPinned) {
          const pinnedSec = c.sections.find((s) => s.crn === nextPinned);
          if (pinnedSec && !instructorMatches(pinnedSec.instructor, cleaned)) {
            nextPinned = null;
          }
        }
        return {
          ...c,
          preferredInstructor: cleaned,
          pinnedCrn: nextPinned,
        };
      })
    );
    setCurrentScheduleIdx(0);
  };

  const handleToggleExcludeInstructor = useCallback(
    (instructorName: string) => {
      const cleaned = instructorName.trim();
      if (!cleaned) return;
      const alreadyExcluded = excludedInstructors.some((x) =>
        instructorMatches(x, cleaned)
      );
      if (alreadyExcluded) {
        setExcludedInstructors((prev) =>
          prev.filter((x) => !instructorMatches(x, cleaned))
        );
      } else {
        setExcludedInstructors((prev) =>
          prev.some((x) => instructorMatches(x, cleaned))
            ? prev
            : [...prev, cleaned]
        );
        // Clear any conflicting preferred instructor or pinned section for the excluded doctor
        setCourses((prev) =>
          prev.map((c) => {
            const nextPref =
              c.preferredInstructor &&
              instructorMatches(c.preferredInstructor, cleaned)
                ? null
                : c.preferredInstructor;
            let nextPin = c.pinnedCrn;
            if (nextPin) {
              const sec = c.sections.find((s) => s.crn === nextPin);
              if (sec && instructorMatches(sec.instructor, cleaned)) {
                nextPin = null;
              }
            }
            if (nextPref === c.preferredInstructor && nextPin === c.pinnedCrn) {
              return c;
            }
            return { ...c, preferredInstructor: nextPref, pinnedCrn: nextPin };
          })
        );
      }
      setCurrentScheduleIdx(0);
    },
    [excludedInstructors]
  );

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
    const { schedules: nextSchedules } = generateSchedules(
      filterCoursesByCampus(nextCourses, selectedCampus),
      {
      offDays,
      blockedTimes,
      excludedInstructors,
      minTime: Number(minTime),
      maxTime: Number(maxTime),
      sortBy,
      excludeClosed,
      preventSameDayExams,
      mergeIdenticalSections,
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
      setActionNotice(`تعذر النسخ التلقائي للحافظة — انسخ الرقم يدوياً: ${crn}`);
      setTimeout(() => setActionNotice(null), 4000);
    }
  };

  const aiCoursesContext = useMemo<AiCourseContextItem[]>(() => {
    const byKey = new Map<string, AiCourseContextItem>();
    const extractInstructors = (sections: BankCourse['sections']) =>
      Array.from(
        new Set(
          sections
            .map((s) => s.instructor?.trim() || '')
            .filter((name) => name.length > 0)
        )
      );

    for (const c of courses) {
      const key = getCourseKey(c);
      byKey.set(key, {
        key,
        code: c.code,
        title: c.title,
        inSidebar: true,
        enabled: c.enabled,
        preferredInstructor: c.preferredInstructor ?? null,
        instructors: extractInstructors(c.sections),
      });
    }
    for (const b of courseBank) {
      const key = getCourseKey(b);
      if (byKey.has(key)) continue;
      byKey.set(key, {
        key,
        code: b.code,
        title: b.title,
        inSidebar: false,
        enabled: false,
        preferredInstructor: null,
        instructors: extractInstructors(b.sections),
      });
    }
    return Array.from(byKey.values());
  }, [courses, courseBank]);

  const handleApplyAiPreferences = (
    result: AIPreferencesResult
  ): { note?: string; warning?: string } | void => {
    const validDays: DayCode[] = ['U', 'M', 'T', 'W', 'R'];
    const nextOffDays = Array.isArray(result.offDays)
      ? result.offDays.filter((d): d is DayCode =>
          validDays.includes(d as DayCode)
        )
      : offDays;

    const parsedMin = Number(result.minTime);
    const parsedMax = Number(result.maxTime);
    const nextMinTime =
      Number.isFinite(parsedMin) && parsedMin >= 420 && parsedMin <= 1260
        ? String(Math.round(parsedMin / 60) * 60)
        : minTime;
    let nextMaxTime =
      Number.isFinite(parsedMax) && parsedMax >= 480 && parsedMax <= 1380
        ? String(Math.round(parsedMax / 60) * 60)
        : maxTime;
    if (Number(nextMaxTime) <= Number(nextMinTime)) {
      nextMaxTime = String(Math.min(1380, Number(nextMinTime) + 60));
    }

    const nextExcludeClosed =
      typeof result.excludeClosed === 'boolean'
        ? result.excludeClosed
        : excludeClosed;
    const nextPreventSameDayExams =
      typeof result.preventSameDayExams === 'boolean'
        ? result.preventSameDayExams
        : preventSameDayExams;

    const validSorts: SortBy[] = ['early', 'late', 'compact', 'days'];
    let nextSortBy = sortBy;
    if (validSorts.includes(result.sortBy)) {
      nextSortBy = result.sortBy;
    } else if (result.preferences?.preferCompact) {
      nextSortBy = 'compact';
    } else if (result.preferences?.preferFewerDays) {
      nextSortBy = 'days';
    } else if (result.preferences?.preferLate) {
      nextSortBy = 'late';
    } else if (result.preferences?.preferEarly) {
      nextSortBy = 'early';
    }

    let nextCourses: Course[] = courses.map((c) => ({
      ...c,
      sections: [...c.sections],
      excludedCrns: [...c.excludedCrns],
    }));

    if (result.clearAllInstructorFilters) {
      nextCourses = nextCourses.map((c) => ({
        ...c,
        preferredInstructor: null,
      }));
    }

    if (Array.isArray(result.disableCourseKeys) && result.disableCourseKeys.length > 0) {
      const disableSet = new Set(result.disableCourseKeys);
      nextCourses = nextCourses.map((c) =>
        disableSet.has(getCourseKey(c)) ? { ...c, enabled: false } : c
      );
    }

    const bankByKey = new Map(courseBank.map((b) => [getCourseKey(b), b]));

    const ensureCourseInList = (courseKey: string): Course | null => {
      const existing = nextCourses.find((c) => getCourseKey(c) === courseKey);
      if (existing) {
        existing.enabled = true;
        return existing;
      }
      const bankCourse = bankByKey.get(courseKey);
      if (!bankCourse) return null;
      const added: Course = {
        ...bankCourse,
        sections: [...bankCourse.sections],
        enabled: true,
        expanded: false,
        pinnedCrn: null,
        excludedCrns: [],
        preferredInstructor: null,
      };
      nextCourses.push(added);
      return added;
    };

    if (Array.isArray(result.enableCourseKeys)) {
      for (const key of result.enableCourseKeys) {
        ensureCourseInList(key);
      }
    }

    const unmatchedInstructors: string[] = [];
    const appliedInstructors: string[] = [];

    if (Array.isArray(result.instructorPreferences)) {
      for (const pref of result.instructorPreferences) {
        if (!pref?.courseKey) continue;
        const targetInstructor = (pref.instructor || '').trim();
        if (!targetInstructor) {
          nextCourses = nextCourses.map((c) =>
            getCourseKey(c) === pref.courseKey
              ? { ...c, preferredInstructor: null }
              : c
          );
          continue;
        }

        const targetCourse = ensureCourseInList(pref.courseKey);
        if (!targetCourse) {
          unmatchedInstructors.push(targetInstructor);
          continue;
        }

        const matchedName = findMatchingInstructorName(
          targetCourse,
          targetInstructor
        );
        if (!matchedName) {
          unmatchedInstructors.push(`${targetInstructor} (${targetCourse.title})`);
          continue;
        }

        targetCourse.preferredInstructor = matchedName;
        if (targetCourse.pinnedCrn) {
          const pinnedSec = targetCourse.sections.find(
            (s) => s.crn === targetCourse.pinnedCrn
          );
          if (pinnedSec && !instructorMatches(pinnedSec.instructor, matchedName)) {
            targetCourse.pinnedCrn = null;
          }
        }
        appliedInstructors.push(`${matchedName} (${targetCourse.title})`);
      }
    }

    const nextOptions = {
      offDays: nextOffDays,
      blockedTimes,
      excludedInstructors,
      minTime: Number(nextMinTime),
      maxTime: Number(nextMaxTime),
      sortBy: nextSortBy,
      excludeClosed: nextExcludeClosed,
      preventSameDayExams: nextPreventSameDayExams,
      mergeIdenticalSections,
    };

    let autoAddedTitles: string[] = [];
    const targetTotal = Number(result.autoFillTotalCourses) || 0;
    if (targetTotal > 0) {
      const autoRes = autoFitCoursesFromBank(
        nextCourses,
        courseBank,
        nextOptions,
        Math.min(8, Math.max(2, targetTotal))
      );
      nextCourses = autoRes.nextCourses;
      autoAddedTitles = autoRes.addedTitles;
    }

    setOffDays(nextOffDays);
    setMinTime(nextMinTime);
    setMaxTime(nextMaxTime);
    setExcludeClosed(nextExcludeClosed);
    setPreventSameDayExams(nextPreventSameDayExams);
    setSortBy(nextSortBy);
    setCourses(nextCourses);
    setScheduleFilter('all');
    setCurrentScheduleIdx(0);

    const nextCampusCourses = filterCoursesByCampus(nextCourses, selectedCampus);
    const enabledCountAfter = nextCampusCourses.filter((c) => c.enabled).length;
    const generatedAfter =
      enabledCountAfter > 0
        ? generateSchedules(nextCampusCourses, nextOptions)
        : { schedules: [] };

    const noteParts: string[] = [];
    if (appliedInstructors.length > 0) {
      noteParts.push(`تم حصر المحاضر: ${appliedInstructors.join('، ')}`);
    }
    if (autoAddedTitles.length > 0) {
      noteParts.push(`أضيفت مقررات متوافقة: ${autoAddedTitles.join('، ')}`);
    }

    const warningParts: string[] = [];
    if (unmatchedInstructors.length > 0) {
      warningParts.push(
        `لم يُعثر على المحاضر المطلوب في شعب المقرر: ${unmatchedInstructors.join('، ')}`
      );
    }
    if (enabledCountAfter > 0 && generatedAfter.schedules.length === 0) {
      warningParts.push(
        'لا توجد توليفة خالية من التعارض بالقيود الحالية — راجع لوحة تحليل التعارض بالأسفل.'
      );
    } else if (enabledCountAfter > 0) {
      noteParts.push(
        `${generatedAfter.schedules.length}${
          generatedAfter.schedules.length >= 300 ? '+' : ''
        } جدول متوافق`
      );
    }

    return {
      note: noteParts.length > 0 ? noteParts.join(' · ') : undefined,
      warning: warningParts.length > 0 ? warningParts.join(' · ') : undefined,
    };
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
        setMaxTime(Number.isFinite(mx) && mx <= 1380 ? String(mx) : '1380');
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
      case 'clear_excluded_crns':
        setCourses((prev) =>
          prev.map((c) =>
            getCourseKey(c) === sug.actionValue ||
            c.code === sug.actionValue
              ? { ...c, excludedCrns: [] }
              : c
          )
        );
        break;
      case 'clear_instructor':
        setCourses((prev) =>
          prev.map((c) =>
            getCourseKey(c) === sug.actionValue ||
            c.code === sug.actionValue
              ? { ...c, preferredInstructor: null }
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

  const handleMergeScrapedSections = (
    items: ScrapedSectionInput[],
    options?: { addToSchedule?: boolean }
  ) => {
    const addToSchedule = Boolean(options?.addToSchedule);
    const result = mergeScrapedSectionsIntoBank(
      items,
      courseBank,
      courses,
      addToSchedule
    );
    setCourseBank(result.nextBank);
    setCourses(result.nextCourses);
    if (result.addedToScheduleCount > 0 || result.updatedSectionsCount > 0) {
      setCurrentScheduleIdx(0);
    }
    return {
      addedSectionsCount: result.addedSectionsCount,
      updatedSectionsCount: result.updatedSectionsCount,
      addedCoursesCount: result.addedCoursesCount,
      addedToScheduleCount: result.addedToScheduleCount,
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
    if (Array.isArray(obj.blockedTimes)) setBlockedTimes(obj.blockedTimes);
    if (Array.isArray(obj.excludedInstructors)) {
      setExcludedInstructors(
        obj.excludedInstructors.filter(
          (x): x is string => typeof x === 'string' && x.trim().length > 0
        )
      );
    }
    if (obj.minTime) setMinTime(String(obj.minTime));
    if (obj.maxTime) setMaxTime(String(obj.maxTime));
    if (obj.sortBy) setSortBy(obj.sortBy);
    if (typeof obj.excludeClosed === 'boolean') setExcludeClosed(obj.excludeClosed);
    if (typeof obj.preventSameDayExams === 'boolean') {
      setPreventSameDayExams(obj.preventSameDayExams);
    }
    if (typeof obj.mergeIdenticalSections === 'boolean') {
      setMergeIdenticalSections(obj.mergeIdenticalSections);
    }
    if (Array.isArray(obj.favoriteSchedules)) {
      setFavoriteSchedules(obj.favoriteSchedules);
    }
    setScheduleFilter('all');
    setFavoriteIdx(0);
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
      blockedTimes,
      excludedInstructors,
      minTime,
      maxTime,
      sortBy,
      excludeClosed,
      preventSameDayExams,
      mergeIdenticalSections,
      favoriteSchedules,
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
    setBlockedTimes([]);
    setExcludedInstructors([]);
    setMinTime('420');
    setMaxTime('780');
    setSortBy('early');
    setExcludeClosed(false);
    setPreventSameDayExams(true);
    setMergeIdenticalSections(true);
    setFavoriteSchedules([]);
    setScheduleFilter('all');
    setFavoriteIdx(0);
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
      setActionNotice(`تعذر النسخ التلقائي للحافظة — أرقام الشعب: ${crns}`);
      setTimeout(() => setActionNotice(null), 5000);
    }
  };

  const handleCopyShareLink = async () => {
    if (!currentSchedule) return;
    const params = new URLSearchParams();
    params.set(
      'crns',
      currentSchedule.items.map((i) => i.section.crn).join(',')
    );
    if (offDays.length > 0) params.set('off', offDays.join(','));
    params.set('min', minTime);
    params.set('max', maxTime);
    params.set('sort', sortBy);
    params.set('closed', excludeClosed ? '0' : '1');
    params.set('exams', preventSameDayExams ? 'prevent' : 'allow');
    const url = `${window.location.origin}${window.location.pathname}?${params.toString()}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedShareLink(true);
      setTimeout(() => setCopiedShareLink(false), 1800);
    } catch {
      setActionNotice(`تعذر النسخ التلقائي — رابط الجدول: ${url}`);
      setTimeout(() => setActionNotice(null), 6000);
    }
  };

  const applyCrnsToSchedule = (
    rawCrns: string[],
    urlOverrides?: {
      offDays?: DayCode[];
      minTime?: number;
      maxTime?: number;
      sortBy?: SortBy;
      excludeClosed?: boolean;
      preventSameDayExams?: boolean;
    }
  ): { matchedCount: number; unknownCrns: string[] } => {
    const cleanCrns = Array.from(
      new Set(
        rawCrns
          .map((c) => c.trim())
          .filter((c) => /^[a-zA-Z0-9_-]{1,20}$/.test(c))
      )
    ).slice(0, 20);

    const matchedEntries: { bank: BankCourse; crn: string; isClosed: boolean }[] = [];
    const matchedCourseKeys = new Set<string>();
    const unknownCrns: string[] = [];

    for (const crn of cleanCrns) {
      let foundBank: BankCourse | null = null;
      let foundIsClosed = false;
      for (const bank of courseBank) {
        const sec = bank.sections.find((s) => s.crn === crn);
        if (sec) {
          foundBank = bank;
          foundIsClosed = sec.isClosed;
          break;
        }
      }
      if (!foundBank) {
        unknownCrns.push(crn);
        continue;
      }
      const key = getCourseKey(foundBank);
      if (matchedCourseKeys.has(key)) continue;
      matchedCourseKeys.add(key);
      matchedEntries.push({ bank: foundBank, crn, isClosed: foundIsClosed });
    }

    if (matchedEntries.length === 0) {
      return { matchedCount: 0, unknownCrns };
    }

    const nextCourses: Course[] = ensureDistinctCourseColors(
      matchedEntries.map(({ bank, crn }) => ({
        ...bank,
        enabled: true,
        expanded: false,
        pinnedCrn: crn,
        excludedCrns: [],
        preferredInstructor: null,
      }))
    );

    // Ensure constraints accommodate the selected sections so they display immediately
    let neededMin = urlOverrides?.minTime ?? Number(minTime);
    let neededMax = urlOverrides?.maxTime ?? Number(maxTime);
    const usedDays = new Set<string>();
    const examDatesSeen = new Set<string>();
    let hasSameDayExams = false;
    let hasClosed = false;

    for (const { bank, crn, isClosed } of matchedEntries) {
      if (isClosed) hasClosed = true;
      const sec = bank.sections.find((s) => s.crn === crn);
      if (!sec) continue;
      for (const m of sec.meetings) {
        usedDays.add(m.day);
        if (m.startMin < neededMin) neededMin = Math.max(420, Math.floor(m.startMin / 60) * 60);
        if (m.endMin > neededMax) neededMax = Math.min(1380, Math.ceil(m.endMin / 60) * 60);
      }
      for (const f of sec.finals) {
        const dKey = f.date?.trim() || f.day;
        if (dKey) {
          if (examDatesSeen.has(dKey)) hasSameDayExams = true;
          examDatesSeen.add(dKey);
        }
      }
    }

    const candidateOffDays = urlOverrides?.offDays ?? offDays;
    const nextOffDays = candidateOffDays.filter((d) => !usedDays.has(d));

    setCourses(nextCourses);
    setOffDays(nextOffDays);
    setMinTime(String(Math.max(420, Math.min(1320, neededMin))));
    setMaxTime(String(Math.max(480, Math.min(1380, Math.max(neededMax, neededMin + 60)))));
    if (urlOverrides?.sortBy) setSortBy(urlOverrides.sortBy);
    if (hasClosed) {
      setExcludeClosed(false);
    } else if (typeof urlOverrides?.excludeClosed === 'boolean') {
      setExcludeClosed(urlOverrides.excludeClosed);
    }
    if (hasSameDayExams) {
      setPreventSameDayExams(false);
    } else if (typeof urlOverrides?.preventSameDayExams === 'boolean') {
      setPreventSameDayExams(urlOverrides.preventSameDayExams);
    }
    setScheduleFilter('all');
    setCurrentScheduleIdx(0);
    setHasSeenWelcome(true);
    setIsRevisitingWelcome(false);

    return { matchedCount: matchedEntries.length, unknownCrns };
  };

  // Support deep links generated by Claude / ChatGPT MCP connector (?crns=10125,10491,...)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const crnsParam = params.get('crns');
    if (!crnsParam) return;

    const rawCrns = crnsParam
      .split(',')
      .map((s) => s.trim())
      .filter((s) => /^[a-zA-Z0-9_-]{1,20}$/.test(s));

    if (rawCrns.length === 0) return;

    const validDayCodes: DayCode[] = ['U', 'M', 'T', 'W', 'R'];
    const validSorts: SortBy[] = ['early', 'late', 'compact', 'days'];

    const offParam = params.get('off');
    const parsedOff = offParam
      ? offParam
          .split(',')
          .map((d) => d.trim().toUpperCase())
          .filter((d): d is DayCode => validDayCodes.includes(d as DayCode))
      : undefined;

    const minParam = Number(params.get('min'));
    const maxParam = Number(params.get('max'));
    const sortParam = params.get('sort') as SortBy | null;
    const closedParam = params.get('closed');
    const examsParam = params.get('exams');

    const result = applyCrnsToSchedule(rawCrns, {
      offDays: parsedOff,
      minTime: Number.isFinite(minParam) && minParam >= 420 && minParam <= 1320 ? minParam : undefined,
      maxTime: Number.isFinite(maxParam) && maxParam >= 480 && maxParam <= 1380 ? maxParam : undefined,
      sortBy: sortParam && validSorts.includes(sortParam) ? sortParam : undefined,
      excludeClosed: closedParam === '0' ? true : closedParam === '1' ? false : undefined,
      preventSameDayExams:
        examsParam === 'allow' ? false : examsParam === 'prevent' ? true : undefined,
    });

    if (result.matchedCount > 0) {
      setActionNotice(
        result.unknownCrns.length > 0
          ? `تم فتح الجدول المقترح (${result.matchedCount} شعب). لم يُعثر على: ${result.unknownCrns.slice(0, 3).join('، ')}`
          : `تم فتح الجدول المقترح بنجاح (${result.matchedCount} شعب).`
      );
      setTimeout(() => setActionNotice(null), 5500);
    } else {
      setActionNotice('لم يتم العثور على شعب مطابقة في الرابط المفتوح.');
      setTimeout(() => setActionNotice(null), 4500);
    }

    ['crns', 'off', 'min', 'max', 'sort', 'closed', 'exams'].forEach((k) =>
      params.delete(k)
    );
    const nextSearch = params.toString();
    const nextUrl = `${window.location.pathname}${nextSearch ? `?${nextSearch}` : ''}${window.location.hash}`;
    window.history.replaceState({}, '', nextUrl);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const totalSectionsCount = useMemo(
    () => campusCourseBank.reduce((sum, c) => sum + c.sections.length, 0),
    [campusCourseBank]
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
      setCourses(ensureDistinctCourseColors(demoCourses));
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
    setIsCatalogModalOpen(true);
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
      <>
        <WelcomePage
          courseBank={courseBank}
          courseBankCount={campusCourseBank.length}
          totalSectionsCount={totalSectionsCount}
          campus={selectedCampus}
          onChangeCampus={handleChangeCampus}
          darkMode={darkMode}
          accentTheme={accentTheme}
          isOwnerMode={isOwnerMode}
          onToggleDarkMode={() => setDarkMode((v) => !v)}
          onChangeAccentTheme={handleChangeAccentTheme}
          onStartFromBank={handleWelcomeStartFromBank}
          onStartFromBanner={handleWelcomeStartFromBanner}
          onStartWithDemo={handleWelcomeStartWithDemo}
          onEnterWorkspace={dismissWelcome}
          onOpenInstructors={() => {
            dismissWelcome();
            setIsInstructorModalOpen(true);
          }}
          onSelectInstructor={(instructorKey) => {
            setPendingInstructorKey(instructorKey);
            dismissWelcome();
            setIsInstructorModalOpen(true);
          }}
          onSelectCourse={(bankCourse) => {
            handleAddCourseFromBank(bankCourse);
            dismissWelcome();
          }}
          onOpenGuide={() => {
            dismissWelcome();
            setIsOnboardingOpen(true);
          }}
          onOpenAiConnect={() => {
            setHasSeenWelcome(true);
            setIsRevisitingWelcome(false);
            setIsAiConnectModalOpen(true);
          }}
          onOpenOwnerUnlock={
            __ENABLE_OWNER_TOOLS__ ? () => setIsOwnerUnlockOpen(true) : undefined
          }
        />
        {__ENABLE_OWNER_TOOLS__ && isOwnerUnlockOpen && LazyOwnerUnlockModal && (
          <Suspense fallback={null}>
            <LazyOwnerUnlockModal
              isOpen={isOwnerUnlockOpen}
              onClose={() => setIsOwnerUnlockOpen(false)}
              onUnlocked={(token) => setOwnerToken(token)}
            />
          </Suspense>
        )}
        <OfflineIndicator />
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <WorkspaceHeader
        isOwnerMode={isOwnerMode}
        coursesCount={courses.length}
        selectedCampus={selectedCampus}
        confirmingReset={confirmingReset}
        accentTheme={accentTheme}
        darkMode={darkMode}
        onRevisitWelcome={() => {
          setIsRevisitingWelcome(true);
          window.scrollTo({ top: 0 });
        }}
        onOpenBannerImport={() => setIsBannerModalOpen(true)}
        onExportJson={handleExportJson}
        onOpenInstructors={() => setIsInstructorModalOpen(true)}
        onOpenStudyPlan={() => setIsStudyPlanModalOpen(true)}
        onRequestReset={handleRequestReset}
        onConfirmReset={handleConfirmReset}
        onCancelReset={() => setConfirmingReset(false)}
        onOpenOnboarding={() => setIsOnboardingOpen(true)}
        onLockOwnerMode={() => {
          setOwnerToken(null);
          setIsBannerModalOpen(false);
        }}
        onChangeCampus={handleChangeCampus}
        onOpenAiConnect={() => setIsAiConnectModalOpen(true)}
        onChangeAccentTheme={handleChangeAccentTheme}
        onToggleDarkMode={() => setDarkMode((v) => !v)}
      />

      {/* Main Workspace */}
      <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 py-5 flex flex-col lg:flex-row items-start gap-5">
        <CourseSidebar
          courseBank={campusCourseBank}
          courses={campusCourses}
          offDays={offDays}
          minTime={minTime}
          maxTime={maxTime}
          sortBy={sortBy}
          excludeClosed={excludeClosed}
          preventSameDayExams={preventSameDayExams}
          mergeIdenticalSections={mergeIdenticalSections}
          onToggleCourseEnabled={handleToggleCourseEnabled}
          onRemoveCourse={handleRemoveCourse}
          onTogglePinCrn={handleTogglePinCrn}
          onToggleExcludeCrn={handleToggleExcludeCrn}
          onToggleOffDay={handleToggleOffDay}
          onChangeMinTime={(val) => {
            setMinTime(val);
            if (Number(val) >= Number(maxTime)) {
              setMaxTime(String(Math.min(1380, Number(val) + 60)));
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
          onToggleMergeIdenticalSections={() => {
            setMergeIdenticalSections((v) => !v);
            setCurrentScheduleIdx(0);
          }}
          onOpenBannerImport={() => setIsBannerModalOpen(true)}
          onOpenCatalog={() => setIsCatalogModalOpen(true)}
          onUpdateSectionFinal={handleUpdateSectionFinal}
          onSetPreferredInstructor={handleSetPreferredInstructor}
          onChangeCourseColor={handleChangeCourseColor}
          blockedTimes={blockedTimes}
          onAddBlockedTime={handleAddBlockedTime}
          onToggleBlockedTime={handleToggleBlockedTime}
          onRemoveBlockedTime={handleRemoveBlockedTime}
          excludedInstructors={excludedInstructors}
          onToggleExcludeInstructor={handleToggleExcludeInstructor}
          onOpenInstructors={() => setIsInstructorModalOpen(true)}
          onOpenStudyPlan={() => setIsStudyPlanModalOpen(true)}
          isOwnerMode={isOwnerMode}
        />

        {/* Schedule & AI Main Area (appears first on mobile) */}
        <div className="order-1 lg:order-2 flex-1 min-w-0 w-full space-y-4">
          {/* 1. AI Schedule Assistant Bar (Owner Mode Only) */}
          {__ENABLE_OWNER_TOOLS__ && isOwnerMode && LazyAiAssistantBar && (
            <Suspense fallback={null}>
              <LazyAiAssistantBar
                currentState={{
                  offDays,
                  minTime,
                  maxTime,
                  sortBy,
                  excludeClosed,
                  preventSameDayExams,
                }}
                coursesContext={aiCoursesContext}
                ownerToken={ownerToken}
                onApplyPreferences={handleApplyAiPreferences}
              />
            </Suspense>
          )}

          {actionNotice && (
            <div className="no-print rounded-xl border border-amber-200 dark:border-amber-800/70 bg-amber-50/90 dark:bg-amber-950/50 px-4 py-2.5 flex items-center justify-between gap-2 text-xs text-amber-900 dark:text-amber-200">
              <span>{actionNotice}</span>
              <button
                type="button"
                onClick={() => setActionNotice(null)}
                className="text-amber-700 dark:text-amber-300 font-semibold hover:underline shrink-0 cursor-pointer"
              >
                إغلاق
              </button>
            </div>
          )}

          {lastExcludedToast && (
            <div className="no-print rounded-xl border border-teal-200 dark:border-teal-800/70 bg-teal-50/70 dark:bg-teal-950/40 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-teal-950 dark:text-teal-200">
              <span>
                تم استبعاد الشعبة{' '}
                <strong className="font-mono">{lastExcludedToast.crn}</strong> (
                {lastExcludedToast.courseTitle}) والانتقال لأقرب خطة بديلة متوافقة.
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleUndoQuickExclude}
                  className="px-2.5 py-1 rounded-md bg-white dark:bg-slate-900 border border-teal-200 dark:border-teal-700 text-teal-700 dark:text-teal-300 font-semibold inline-flex items-center gap-1 hover:bg-teal-100/60 dark:hover:bg-slate-800 cursor-pointer"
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

          {/* Schedule Content / Onboarding Guide / Conflict Explainer / Favorites */}
          {courses.length === 0 ? (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-8 space-y-6">
              <div className="max-w-2xl mx-auto text-center space-y-2.5">
                <KhuttaLogo className="w-12 h-12 rounded-xl shadow-xs mx-auto" />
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
                    <span className="w-6 h-6 rounded-md bg-teal-700 text-white text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                      1
                    </span>
                    <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100">
                      أضف مقرراتك
                    </h3>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {isOwnerMode
                      ? `اختر موادك من المخزن المدمج (${campusCourseBank.length} مقرراً) أو ارفع لقطة شاشة/PDF من نظام بانر لاستخراج الشعب تلقائياً.`
                      : `اختر موادك مباشرة من المخزن المدمج (${campusCourseBank.length} مقرراً) مع استعراض الشعب والمحاضرين والمقاعد المتبقية.`}
                  </p>
                </div>

                <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-4 space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-md bg-teal-700 text-white text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                      2
                    </span>
                    <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100">
                      حدّد قيودك ورغبتك
                    </h3>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {isOwnerMode
                      ? 'اختر أيام الإجازة (الأوف) وأوقات الدوام، أو اكتب رغبتك بالعامية للمساعد الذكي بالأعلى ليضبطها عنك فوراً.'
                      : 'اختر أيام الإجازة (الأوف) وأوقات الدوام المناسبة، وحدّد المحاضر المفضّل لكل مقرر أو استبعد الشعب المغلقة.'}
                  </p>
                </div>

                <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-4 space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-md bg-teal-700 text-white text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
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
                  onClick={() => setIsCatalogModalOpen(true)}
                  className="h-10 px-4 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>إضافة مقررات ({campusCourseBank.length})</span>
                </button>
                <button
                  type="button"
                  onClick={handleLoadDemoSample}
                  className="h-10 px-3.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400" />
                  <span>تجربة مثال جاهز</span>
                </button>
                {isOwnerMode && (
                  <button
                    type="button"
                    onClick={() => setIsBannerModalOpen(true)}
                    className="h-10 px-3.5 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-teal-700 dark:hover:text-teal-400 hover:bg-slate-100 dark:hover:bg-slate-800 inline-flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer"
                  >
                    <UploadCloud className="w-4 h-4" />
                    <span>استيراد من بانر</span>
                  </button>
                )}
              </div>
            </div>
          ) : enabledCount === 0 && scheduleFilter === 'all' ? (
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
              <div className="flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setCourses((prev) =>
                      prev.map((c) => ({ ...c, enabled: true }))
                    );
                    setCurrentScheduleIdx(0);
                  }}
                  className="h-9 px-4 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold cursor-pointer"
                >
                  تفعيل جميع المقررات
                </button>
                {resolvedFavorites.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setScheduleFilter('favorites')}
                    className="h-9 px-4 rounded-lg border border-amber-300 dark:border-amber-700/70 bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-200 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                    <span>عرض المفضلة ({resolvedFavorites.length})</span>
                  </button>
                )}
              </div>
            </div>
          ) : scheduleFilter === 'favorites' && resolvedFavorites.length === 0 ? (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
              <div className="border-b border-slate-200 dark:border-slate-800 px-3 sm:px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-0.5 p-1 rounded-lg bg-slate-100 dark:bg-slate-800/80 tabular-nums">
                  <button
                    type="button"
                    onClick={() => setScheduleFilter('all')}
                    className="px-2.5 py-1 rounded-md text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 whitespace-nowrap transition-colors cursor-pointer"
                  >
                    الكل ({schedules.length}
                    {truncated ? '+' : ''})
                  </button>
                  <button
                    type="button"
                    onClick={() => setScheduleFilter('favorites')}
                    className="px-2.5 py-1 rounded-md text-xs font-semibold bg-white dark:bg-slate-900 text-amber-700 dark:text-amber-300 shadow-xs inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
                  >
                    <Star className="w-3 h-3" />
                    <span>المفضلة (0)</span>
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => setScheduleFilter('all')}
                  className="h-8 px-3 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold cursor-pointer"
                >
                  العودة إلى كل الجداول
                </button>
              </div>
              <div className="p-8 text-center space-y-3">
                <div className="w-11 h-11 rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800/60 text-amber-500 flex items-center justify-center mx-auto">
                  <Star className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                  لا توجد جداول مفضلة بعد
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
                  اضغط على زر «حفظ بالمفضلة» بجانب أي جدول يعجبك لحفظه هنا والرجوع
                  إليه أو المقارنة بين اختياراتك بسهولة.
                </p>
                <button
                  type="button"
                  onClick={() => setScheduleFilter('all')}
                  className="h-9 px-4 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold cursor-pointer"
                >
                  استعراض كل الجداول ({schedules.length}
                  {truncated ? '+' : ''})
                </button>
              </div>
            </div>
          ) : scheduleFilter === 'all' && schedules.length === 0 ? (
            <div className="space-y-3">
              {resolvedFavorites.length > 0 && (
                <div className="no-print rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-slate-700 dark:text-slate-300">
                    لا توجد نتائج بالقيود الحالية، لكن لديك جداول محفوظة في المفضلة:
                  </span>
                  <button
                    type="button"
                    onClick={() => setScheduleFilter('favorites')}
                    className="h-8 px-3 rounded-lg border border-amber-300 dark:border-amber-700/70 bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-200 font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                  >
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                    <span>المفضلة ({resolvedFavorites.length})</span>
                  </button>
                </div>
              )}
              <ConflictExplainerPanel
                courses={campusCourses}
                constraints={{
                  offDays,
                  minTime,
                  maxTime,
                  excludeClosed,
                  preventSameDayExams,
                }}
                isOwnerMode={isOwnerMode}
                ownerToken={ownerToken}
                onApplySuggestion={handleApplyConflictSuggestion}
              />
            </div>
          ) : currentSchedule ? (
            <>
              <WeeklyTimetable
                schedule={currentSchedule}
                courses={campusCourses}
                courseBank={campusCourseBank}
                offDays={offDays}
                blockedTimes={blockedTimes}
                constraints={{
                  minTime: Number(minTime),
                  maxTime: Number(maxTime),
                  excludeClosed,
                  preventSameDayExams,
                  excludedInstructors,
                }}
                onBulkAssignFinalsWeek={
                  isOwnerMode ? handleBulkAssignFinalsWeek : undefined
                }
                onQuickExcludeCrn={handleQuickExcludeCrn}
                onSelectAlternativeSection={(courseKey, targetCrn) => {
                  if (scheduleFilter === 'favorites') setScheduleFilter('all');
                  handleSelectAlternativeSection(courseKey, targetCrn);
                }}
                onTogglePinCrn={handleTogglePinCrn}
                onToggleCourseEnabled={handleToggleCourseEnabled}
                onSetPreferredInstructor={handleSetPreferredInstructor}
                navigatorSlot={
                  <>
                  <div
                    id="schedule-navigator-bar"
                    className="no-print sticky top-16 z-20 rounded-t-xl border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xs shadow-xs px-3 sm:px-4 py-2 flex flex-wrap lg:flex-nowrap items-center justify-between gap-2 scroll-mt-20"
                  >
                    <div className="flex flex-wrap sm:flex-nowrap items-center gap-1.5 sm:gap-2 min-w-0">
                      {/* Prev / Next arrows */}
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          disabled={safeIdx <= 0}
                          onClick={() =>
                            setActiveScheduleIdx((i) => Math.max(0, i - 1))
                          }
                          aria-label="الجدول السابق"
                          title="السابق (سهم يمين)"
                          className="h-8.5 w-8.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 flex items-center justify-center cursor-pointer disabled:cursor-not-allowed"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          disabled={safeIdx >= displayedSchedules.length - 1}
                          onClick={() =>
                            setActiveScheduleIdx((i) =>
                              Math.min(displayedSchedules.length - 1, i + 1)
                            )
                          }
                          aria-label="الجدول التالي"
                          title="التالي (سهم يسار)"
                          className="h-8.5 w-8.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 flex items-center justify-center cursor-pointer disabled:cursor-not-allowed"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Page counter & quick jump */}
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          const num = Number(jumpInput);
                          if (Number.isFinite(num)) {
                            const clamped = Math.min(
                              Math.max(1, Math.round(num)),
                              displayedSchedules.length
                            );
                            setActiveScheduleIdx(clamped - 1);
                            setJumpInput(String(clamped));
                          }
                        }}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 dark:text-slate-300 tabular-nums shrink-0 whitespace-nowrap"
                      >
                        <input
                          type="number"
                          min={1}
                          max={displayedSchedules.length}
                          value={jumpInput}
                          onChange={(e) => setJumpInput(e.target.value)}
                          onBlur={() => {
                            const num = Number(jumpInput);
                            if (Number.isFinite(num) && num >= 1) {
                              const clamped = Math.min(
                                Math.max(1, Math.round(num)),
                                displayedSchedules.length
                              );
                              setActiveScheduleIdx(clamped - 1);
                              setJumpInput(String(clamped));
                            } else {
                              setJumpInput(String(safeIdx + 1));
                            }
                          }}
                          aria-label="رقم الجدول المعروض"
                          className="w-11 h-8 px-1 text-center rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono text-xs font-bold text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500/30"
                        />
                        <span>
                          / {displayedSchedules.length}
                          {scheduleFilter === 'all' && truncated ? '+' : ''}
                        </span>
                      </form>

                      {/* Favorite / Star icon button */}
                      <button
                        type="button"
                        aria-pressed={isCurrentFavorite}
                        aria-label={
                          isCurrentFavorite
                            ? 'إزالة من المفضلة'
                            : 'حفظ في المفضلة'
                        }
                        onClick={() => handleToggleFavoriteSchedule(currentSchedule)}
                        title={
                          isCurrentFavorite
                            ? 'إزالة هذا الجدول من المفضلة'
                            : 'حفظ هذا الجدول في المفضلة'
                        }
                        className={`h-8.5 px-2.5 rounded-lg border text-xs font-semibold inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                          isCurrentFavorite
                            ? 'border-amber-300 dark:border-amber-700/80 bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-200 hover:bg-amber-100/80 dark:hover:bg-amber-900/40'
                            : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200'
                        }`}
                      >
                        <Star
                          className={`w-3.5 h-3.5 ${
                            isCurrentFavorite
                              ? 'fill-amber-400 text-amber-500'
                              : ''
                          }`}
                        />
                        <span className="hidden sm:inline">
                          {isCurrentFavorite ? 'محفوظ' : 'حفظ'}
                        </span>
                      </button>

                      {/* All / Favorites Segmented Switch */}
                      <div className="flex items-center gap-0.5 p-0.5 rounded-lg bg-slate-100 dark:bg-slate-800/80 tabular-nums shrink-0">
                        <button
                          type="button"
                          onClick={() => setScheduleFilter('all')}
                          className={`h-7.5 px-2.5 rounded-md text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                            scheduleFilter === 'all'
                              ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
                              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                          }`}
                        >
                          الكل ({schedules.length}
                          {truncated ? '+' : ''})
                        </button>
                        <button
                          type="button"
                          onClick={() => setScheduleFilter('favorites')}
                          className={`h-7.5 px-2.5 rounded-md text-xs font-semibold inline-flex items-center gap-1 whitespace-nowrap transition-colors cursor-pointer ${
                            scheduleFilter === 'favorites'
                              ? 'bg-white dark:bg-slate-900 text-amber-700 dark:text-amber-300 shadow-xs'
                              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                          }`}
                        >
                          <Star
                            className={`w-3 h-3 ${
                              resolvedFavorites.length > 0
                                ? 'fill-amber-400 text-amber-500'
                                : ''
                            }`}
                          />
                          <span>المفضلة ({resolvedFavorites.length})</span>
                        </button>
                      </div>

                      {scheduleFilter === 'favorites' && !isCurrentCompatible && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-700 dark:text-amber-400 whitespace-nowrap shrink-0">
                          <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                          <span>خارج القيود</span>
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => void handleCopyAllCrns()}
                        title="نسخ جميع الأرقام المرجعية للشعب"
                        className="h-8.5 px-2.5 sm:px-3 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {copiedAllCrns ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                            <span>تم النسخ</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>نسخ الشعب</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => void handleCopyShareLink()}
                        title="نسخ رابط يفتح هذا الجدول مباشرة"
                        aria-label="نسخ رابط الجدول"
                        className="h-8.5 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {copiedShareLink ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                            <span className="hidden sm:inline">تم نسخ الرابط</span>
                          </>
                        ) : (
                          <>
                            <Link2 className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">رابط</span>
                          </>
                        )}
                      </button>

                      <button
                        id="export-schedule-btn"
                        type="button"
                        onClick={() => setIsExportModalOpen(true)}
                        className="h-8.5 px-3 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                      >
                        <ImageDown className="w-3.5 h-3.5" />
                        <span>حفظ كصورة</span>
                      </button>
                    </div>
                  </div>
                  {isCurrentFavorite && currentFavoriteEntry && (
                    <div className="no-print border-b border-amber-200/80 dark:border-amber-900/50 bg-amber-50/70 dark:bg-amber-950/25 px-3 sm:px-4 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                      {editingFavoriteId === currentFavoriteEntry.id ? (
                        <form
                          onSubmit={(e) => {
                            e.preventDefault();
                            handleRenameFavoriteSchedule(
                              currentFavoriteEntry.id,
                              favoriteLabelDraft
                            );
                          }}
                          className="flex flex-wrap items-center gap-1.5 flex-1 min-w-0"
                        >
                          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500 shrink-0" />
                          <input
                            type="text"
                            autoFocus
                            maxLength={40}
                            value={favoriteLabelDraft}
                            onChange={(e) => setFavoriteLabelDraft(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Escape') {
                                setEditingFavoriteId(null);
                                setFavoriteLabelDraft('');
                              }
                            }}
                            placeholder="اكتب اسماً للجدول مثل: خطة الصباح أو أوف الخميس"
                            aria-label="اسم الجدول المفضل"
                            className="h-7.5 flex-1 min-w-[180px] max-w-xs px-2.5 rounded-md border border-amber-300 dark:border-amber-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-400/40"
                          />
                          <button
                            type="submit"
                            className="h-7.5 px-2.5 rounded-md bg-teal-700 hover:bg-teal-800 text-white font-semibold whitespace-nowrap cursor-pointer"
                          >
                            حفظ الاسم
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setEditingFavoriteId(null);
                              setFavoriteLabelDraft('');
                            }}
                            className="h-7.5 px-2 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 font-semibold whitespace-nowrap cursor-pointer"
                          >
                            إلغاء
                          </button>
                        </form>
                      ) : (
                        <div className="flex flex-wrap items-center gap-2 min-w-0">
                          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500 shrink-0" />
                          <span className="font-bold text-amber-900 dark:text-amber-200 truncate">
                            {currentFavoriteEntry.label?.trim()
                              ? currentFavoriteEntry.label.trim()
                              : 'جدول مفضل بدون اسم'}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setEditingFavoriteId(currentFavoriteEntry.id);
                              setFavoriteLabelDraft(
                                currentFavoriteEntry.label ?? ''
                              );
                            }}
                            className="inline-flex items-center gap-1 text-[11px] font-semibold text-teal-700 dark:text-teal-400 hover:underline whitespace-nowrap cursor-pointer"
                          >
                            <Pencil className="w-3 h-3" />
                            <span>
                              {currentFavoriteEntry.label?.trim()
                                ? 'تعديل الاسم'
                                : 'إضافة اسم'}
                            </span>
                          </button>
                        </div>
                      )}

                      {scheduleFilter === 'favorites' &&
                        resolvedFavorites.length > 1 && (
                          <div className="flex flex-wrap items-center gap-1.5">
                            {resolvedFavorites.map((fav, idx) => {
                              const active = idx === safeIdx;
                              return (
                                <button
                                  key={fav.id}
                                  type="button"
                                  onClick={() => setFavoriteIdx(idx)}
                                  className={`h-6.5 px-2 rounded-md text-[11px] font-semibold whitespace-nowrap max-w-[140px] truncate transition-colors cursor-pointer ${
                                    active
                                      ? 'bg-amber-600 text-white shadow-2xs'
                                      : 'bg-white/80 dark:bg-slate-900/70 border border-amber-200 dark:border-amber-800/70 text-amber-900 dark:text-amber-200 hover:bg-white dark:hover:bg-slate-900'
                                  }`}
                                >
                                  {fav.label?.trim() || `مفضل ${idx + 1}`}
                                </button>
                              );
                            })}
                            <button
                              type="button"
                              onClick={() => setIsCompareFavoritesOpen(true)}
                              className="h-6.5 px-2.5 rounded-md border border-teal-300 dark:border-teal-700 bg-white dark:bg-slate-900 text-teal-800 dark:text-teal-300 hover:bg-teal-50 dark:hover:bg-teal-950/60 text-[11px] font-bold inline-flex items-center gap-1 whitespace-nowrap cursor-pointer transition-colors"
                            >
                              <Columns2 className="w-3 h-3 shrink-0" />
                              <span>مقارنة جدولين</span>
                            </button>
                          </div>
                        )}
                    </div>
                  )}
                  </>
                }
                mobileBottomNavSlot={
                  <div className="no-print md:hidden border-t border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-950/90 rounded-b-xl px-3 py-2 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        disabled={safeIdx <= 0}
                        onClick={() =>
                          setActiveScheduleIdx((i) => Math.max(0, i - 1))
                        }
                        className="h-9 px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 disabled:opacity-40 text-xs font-semibold inline-flex items-center gap-1 cursor-pointer disabled:cursor-not-allowed"
                      >
                        <ChevronRight className="w-4 h-4" />
                        <span>السابق</span>
                      </button>

                      <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300 tabular-nums">
                        <span>
                          {safeIdx + 1} / {displayedSchedules.length}
                          {scheduleFilter === 'all' && truncated ? '+' : ''}
                        </span>
                        <button
                          type="button"
                          aria-pressed={isCurrentFavorite}
                          onClick={() =>
                            handleToggleFavoriteSchedule(currentSchedule)
                          }
                          className={`h-8 px-2.5 rounded-lg border inline-flex items-center gap-1 cursor-pointer ${
                            isCurrentFavorite
                              ? 'border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300'
                              : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300'
                          }`}
                        >
                          <Star
                            className={`w-3.5 h-3.5 ${
                              isCurrentFavorite
                                ? 'fill-amber-400 text-amber-500'
                                : ''
                            }`}
                          />
                          <span>{isCurrentFavorite ? 'محفوظ' : 'حفظ'}</span>
                        </button>
                      </div>

                      <button
                        type="button"
                        disabled={safeIdx >= displayedSchedules.length - 1}
                        onClick={() =>
                          setActiveScheduleIdx((i) =>
                            Math.min(displayedSchedules.length - 1, i + 1)
                          )
                        }
                        className="h-9 px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 disabled:opacity-40 text-xs font-semibold inline-flex items-center gap-1 cursor-pointer disabled:cursor-not-allowed"
                      >
                        <span>التالي</span>
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-center gap-1 p-1 rounded-lg bg-slate-200/70 dark:bg-slate-800/80 tabular-nums">
                      <button
                        type="button"
                        onClick={() => setScheduleFilter('all')}
                        className={`flex-1 py-1 rounded-md text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                          scheduleFilter === 'all'
                            ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
                            : 'text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        الكل ({schedules.length}
                        {truncated ? '+' : ''})
                      </button>
                      <button
                        type="button"
                        onClick={() => setScheduleFilter('favorites')}
                        className={`flex-1 py-1 rounded-md text-xs font-semibold inline-flex items-center justify-center gap-1 whitespace-nowrap transition-colors cursor-pointer ${
                          scheduleFilter === 'favorites'
                            ? 'bg-white dark:bg-slate-900 text-amber-700 dark:text-amber-300 shadow-xs'
                            : 'text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        <Star
                          className={`w-3 h-3 ${
                            resolvedFavorites.length > 0
                              ? 'fill-amber-400 text-amber-500'
                              : ''
                          }`}
                        />
                        <span>المفضلة ({resolvedFavorites.length})</span>
                      </button>
                    </div>
                  </div>
                }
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
                      <span className="no-print text-[11px] font-mono tabular-nums text-teal-700 dark:text-teal-400 truncate">
                        {currentSchedule.items
                          .map((i) =>
                            i.altCrns && i.altCrns.length > 0
                              ? `${i.section.crn} (+${i.altCrns.length})`
                              : i.section.crn
                          )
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
                        className="flex flex-col justify-between gap-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3 py-2.5 text-xs"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-start gap-2 min-w-0">
                            <span
                              className={`w-1.5 h-9 rounded-sm shrink-0 mt-0.5 ${colors.badge}`}
                              aria-hidden="true"
                            />
                            <div className="min-w-0 space-y-0.5">
                              <div className="font-semibold text-slate-900 dark:text-slate-100 truncate">
                                {item.courseTitle}
                              </div>
                              {item.section.instructor?.trim() && (
                                <div className="flex items-center gap-1 text-xs font-bold text-slate-800 dark:text-slate-200">
                                  <User className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400 shrink-0" />
                                  <span className="truncate">
                                    {item.section.instructor.trim()}
                                  </span>
                                </div>
                              )}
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
                              className="h-7 px-2 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 font-mono tabular-nums font-bold text-teal-700 dark:text-teal-400 inline-flex items-center gap-1 cursor-pointer"
                            >
                              <span>{item.section.crn}</span>
                              {item.altCrns && item.altCrns.length > 0 && (
                                <span className="font-sans text-[10.5px] font-semibold text-slate-500 dark:text-slate-400">
                                  +{item.altCrns.length}{' '}
                                  {item.altCrns.length === 1 ? 'بديل' : 'بدائل'}
                                </span>
                              )}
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
                        {item.altCrns && item.altCrns.length > 0 && (
                          <div className="pt-1.5 border-t border-slate-200/70 dark:border-slate-800/70 flex flex-wrap items-center gap-1.5 text-[11px]">
                            <span className="text-slate-500 dark:text-slate-400 font-medium">
                              بدائل مطابقة بالوقت:
                            </span>
                            {item.altCrns.map((altCrn) => (
                              <button
                                key={altCrn}
                                type="button"
                                onClick={() => void handleCopySingleCrn(altCrn)}
                                title={`نسخ الرقم المرجعي البديل ${altCrn}`}
                                className="px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-teal-400 font-mono tabular-nums text-slate-700 dark:text-slate-300 inline-flex items-center gap-1 cursor-pointer"
                              >
                                <span>{altCrn}</span>
                                {copiedItemCrn === altCrn && (
                                  <Check className="w-2.5 h-2.5 text-emerald-600" />
                                )}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </>
          ) : null}
        </div>
      </main>

      {/* Quiet Workspace Footer */}
      <footer className="no-print border-t border-slate-200/80 dark:border-slate-800/80 bg-white/60 dark:bg-slate-900/40">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-3 space-y-2 text-[11px] text-slate-500 dark:text-slate-400">
          <p className="leading-relaxed text-center sm:text-right text-slate-500 dark:text-slate-400">
            تنبيه: جميع البيانات والمواعيد وأسماء المحاضرين المعروضة قد تتغيّر أو
            تحتمل الخطأ؛ المرجع الرسمي والمعتمد هو نظام الجامعة (بانر) فقط،
            وخُطّة مجرد أداة مساعدة لتنظيم الجدول وترتيب الخيارات.
          </p>
          <div className="pt-2 border-t border-slate-200/70 dark:border-slate-800/70 flex flex-wrap items-center justify-between gap-3 text-slate-400 dark:text-slate-500">
            <span>
              خُطّة · منظم الجداول الجامعية · آخر تحديث للبيانات: {DATA_LAST_UPDATED_LABEL} · تُحفظ بيانات جدولك محلياً على جهازك
            </span>
          <div className="flex items-center gap-2.5 shrink-0">
            <XAccountLink />
            <VersionBadge />
            {__ENABLE_OWNER_TOOLS__ && !isOwnerMode && (
              <button
                type="button"
                onClick={() => setIsOwnerUnlockOpen(true)}
                title="فتح وضع المالك"
                aria-label="فتح وضع المالك"
                className="p-1 rounded text-slate-300 dark:text-slate-700 hover:text-slate-500 dark:hover:text-slate-400 transition-colors cursor-pointer"
              >
                <Lock className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
          </div>
        </div>
      </footer>

      {/* Banner Import Modal (Owner Mode Only) */}
      {__ENABLE_OWNER_TOOLS__ && isOwnerMode && isBannerModalOpen && LazyBannerImportModal && (
        <Suspense fallback={null}>
          <LazyBannerImportModal
            isOpen={isBannerModalOpen}
            onClose={() => setIsBannerModalOpen(false)}
            onMergeSections={handleMergeScrapedSections}
            onImportFullBackup={handleImportFullBackup}
            onExportBackup={handleExportJson}
            ownerToken={ownerToken}
          />
        </Suspense>
      )}

      {/* Spacious Course Catalog Modal (Lazy) */}
      {isCatalogModalOpen && (
        <Suspense fallback={null}>
          <LazyCourseCatalogModal
            isOpen={isCatalogModalOpen}
            onClose={() => setIsCatalogModalOpen(false)}
            courseBank={courseBank}
            activeCourses={campusCourses}
            onAddCourse={handleAddCourseFromBank}
            onRemoveCourse={handleRemoveCourse}
            campus={selectedCampus}
            onChangeCampus={handleChangeCampus}
          />
        </Suspense>
      )}

      {/* Instructor Schedules Directory Modal (Lazy) */}
      {isInstructorModalOpen && (
        <Suspense fallback={null}>
          <LazyInstructorScheduleModal
            isOpen={isInstructorModalOpen}
            onClose={() => setIsInstructorModalOpen(false)}
            courseBank={courseBank}
            activeCourses={campusCourses}
            onAddCourse={handleAddCourseFromBank}
            onPinCourseSection={handlePinCourseSection}
            onTogglePinCrn={handleTogglePinCrn}
            darkMode={darkMode}
            accentTheme={accentTheme}
            initialInstructorKey={pendingInstructorKey}
            onConsumeInitialInstructor={handleConsumeInitialInstructor}
            campus={selectedCampus}
            onChangeCampus={handleChangeCampus}
            excludedInstructors={excludedInstructors}
            onToggleExcludeInstructor={handleToggleExcludeInstructor}
          />
        </Suspense>
      )}

      {/* Official Study Plan Tracker Modal (Sharia & Usul al-Din 1447H) */}
      {isStudyPlanModalOpen && (
        <Suspense fallback={null}>
          <LazyStudyPlanModal
            isOpen={isStudyPlanModalOpen}
            onClose={() => setIsStudyPlanModalOpen(false)}
            courseBank={courseBank}
            activeCourses={campusCourses}
            campus={selectedCampus}
            onChangeCampus={handleChangeCampus}
            activePlanId={activeStudyPlanId}
            onChangePlan={handleChangeStudyPlan}
            completedCodes={completedPlanCodes}
            onToggleCompleted={handleToggleCompletedPlanCode}
            onMergeCompletedCodes={handleMergeCompletedPlanCodes}
            onResetCompleted={handleResetCompletedPlanCodes}
            onAddCourse={handleAddCourseFromBank}
            onRemoveCourse={handleRemoveCourse}
          />
        </Suspense>
      )}

      {/* Export Schedule Image / Lock-Screen Wallpaper Modal (Lazy) */}
      {currentSchedule && isExportModalOpen && (
        <Suspense fallback={null}>
          <LazyExportScheduleModal
            isOpen={isExportModalOpen}
            onClose={() => setIsExportModalOpen(false)}
            schedule={currentSchedule}
            scheduleNumber={safeIdx + 1}
            totalSchedules={displayedSchedules.length}
            offDays={offDays}
            appDarkMode={darkMode}
            accentTheme={accentTheme}
          />
        </Suspense>
      )}

      {/* Compare Two Favorite Schedules Modal (Lazy) */}
      {isCompareFavoritesOpen && resolvedFavorites.length >= 2 && (
        <Suspense fallback={null}>
          <LazyCompareFavoritesModal
            isOpen={isCompareFavoritesOpen}
            onClose={() => setIsCompareFavoritesOpen(false)}
            favorites={resolvedFavorites}
            initialLeftIndex={scheduleFilter === 'favorites' ? safeIdx : 0}
            onSelectFavorite={(idx) => {
              setScheduleFilter('favorites');
              setFavoriteIdx(idx);
            }}
          />
        </Suspense>
      )}

      {/* Claude & ChatGPT MCP Connector / Share Modal (Lazy) */}
      {isAiConnectModalOpen && (
        <Suspense fallback={null}>
          <LazyAiConnectModal
            isOpen={isAiConnectModalOpen}
            onClose={() => setIsAiConnectModalOpen(false)}
            courseBank={campusCourseBank}
            activeCourses={campusCourses}
            offDays={offDays}
            minTime={minTime}
            maxTime={maxTime}
            sortBy={sortBy}
            excludeClosed={excludeClosed}
            preventSameDayExams={preventSameDayExams}
            onApplyCrns={(crns) => applyCrnsToSchedule(crns)}
          />
        </Suspense>
      )}

      {/* Owner Passcode Modal */}
      {__ENABLE_OWNER_TOOLS__ && isOwnerUnlockOpen && LazyOwnerUnlockModal && (
        <Suspense fallback={null}>
          <LazyOwnerUnlockModal
            isOpen={isOwnerUnlockOpen}
            onClose={() => setIsOwnerUnlockOpen(false)}
            onUnlocked={(token) => setOwnerToken(token)}
          />
        </Suspense>
      )}
      {/* Interactive Step-by-Step Onboarding Tour */}
      <OnboardingTour
        isOpen={isOnboardingOpen}
        onComplete={handleCompleteOnboarding}
      />

      {/* What's New Modal (once per version for returning users, Lazy) */}
      {isWhatsNewOpen && (
        <Suspense fallback={null}>
          <LazyWhatsNewModal
            isOpen={isWhatsNewOpen}
            onClose={handleCloseWhatsNew}
            activeCourses={courses}
            onStartTour={() => setIsOnboardingOpen(true)}
          />
        </Suspense>
      )}

      <OfflineIndicator />
    </div>
  );
}
