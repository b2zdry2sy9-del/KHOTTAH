import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AlertCircle,
  AlertTriangle,
  Check,
  CheckCheck,
  ChevronDown,
  ChevronsDownUp,
  ChevronsUpDown,
  Copy,
  Layers,
  Lock,
  Plus,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';
import type { BankCourse, CampusType, Course } from '../types/schedule';
import {
  STUDY_PLAN_GROUPS,
  findBankCourseForPlanCourse,
  getMissingPrerequisites,
  getStudyPlanById,
  loadCompletedPlanCodesForPlan,
  type StudyPlanCourse,
  type StudyPlanElectiveGroup,
} from '../data/shariaStudyPlan';
import { USUL_COMMON_COURSE_CODES, USUL_DIN_PLANS } from '../data/usulDinPlans';
import {
  filterCoursesByCampus,
  getCourseKey,
  normalizeArabicName,
} from '../utils/scheduleEngine';

interface StudyPlanModalProps {
  isOpen: boolean;
  onClose: () => void;
  courseBank: BankCourse[];
  activeCourses: Course[];
  campus: CampusType;
  onChangeCampus: (campus: CampusType) => void;
  activePlanId: string;
  onChangePlan: (planId: string) => void;
  completedCodes: Set<string>;
  onToggleCompleted: (code: string) => void;
  onMergeCompletedCodes?: (codes: string[]) => void;
  onResetCompleted: () => void;
  onAddCourse: (bankCourse: BankCourse) => void;
  onRemoveCourse: (courseKey: string) => void;
}

type PlanViewTab = 'all' | 'levels' | 'electives' | 'ready' | 'prereqs';

const COLLEGE_SHORT_LABELS: Record<string, string> = {
  'كلية الشريعة': 'الشريعة',
  'كلية أصول الدين والدعوة': 'أصول الدين',
  'كلية اللغة العربية': 'اللغة العربية',
  'كلية العلوم والدراسات الإنسانية (حريملاء)': 'حريملاء',
};

export const StudyPlanModal: React.FC<StudyPlanModalProps> = ({
  isOpen,
  onClose,
  courseBank: fullCourseBank,
  activeCourses,
  campus,
  onChangeCampus,
  activePlanId,
  onChangePlan,
  completedCodes,
  onToggleCompleted,
  onMergeCompletedCodes,
  onResetCompleted,
  onAddCourse,
  onRemoveCourse,
}) => {
  const [search, setSearch] = useState('');
  const [viewTab, setViewTab] = useState<PlanViewTab>('all');
  const [onlyRemaining, setOnlyRemaining] = useState(false);
  const [isPlanPickerOpen, setIsPlanPickerOpen] = useState(false);
  const [pickerSearch, setPickerSearch] = useState('');
  const [pickerCollege, setPickerCollege] = useState<string>('all');
  const [confirmingReset, setConfirmingReset] = useState(false);
  const [copiedNotice, setCopiedNotice] = useState<string | null>(null);
  const [collapsedLevels, setCollapsedLevels] = useState<Set<number>>(() => new Set());
  const [activeJumpTarget, setActiveJumpTarget] = useState<string | null>(null);

  const scrollBodyRef = useRef<HTMLDivElement>(null);

  const activePlan = useMemo(() => getStudyPlanById(activePlanId), [activePlanId]);

  const totalPlansCount = useMemo(
    () => STUDY_PLAN_GROUPS.reduce((sum, g) => sum + g.plans.length, 0),
    []
  );

  // Reset transient UI state only when switching plans
  useEffect(() => {
    setConfirmingReset(false);
    setCopiedNotice(null);
    setCollapsedLevels(new Set());
    setActiveJumpTarget(null);
    if (scrollBodyRef.current) {
      scrollBodyRef.current.scrollTop = 0;
    }
  }, [activePlan.id]);

  // Leave electives tab if newly selected plan has no elective groups
  useEffect(() => {
    if (viewTab === 'electives' && activePlan.electiveGroups.length === 0) {
      setViewTab('all');
    }
  }, [activePlan.electiveGroups.length, viewTab]);

  // Saved progress snapshot per plan for the plan directory picker
  const savedStatsByPlanId = useMemo(() => {
    if (!isPlanPickerOpen) return new Map<string, number>();
    const map = new Map<string, number>();
    for (const grp of STUDY_PLAN_GROUPS) {
      for (const p of grp.plans) {
        const count =
          p.id === activePlan.id
            ? completedCodes.size
            : loadCompletedPlanCodesForPlan(p.id).size;
        if (count > 0) map.set(p.id, count);
      }
    }
    return map;
  }, [isPlanPickerOpen, activePlan.id, completedCodes.size]);

  const scopedBank = useMemo(
    () => filterCoursesByCampus(fullCourseBank, campus),
    [fullCourseBank, campus]
  );

  const activeKeySet = useMemo(
    () => new Set(activeCourses.map((c) => getCourseKey(c))),
    [activeCourses]
  );

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isPlanPickerOpen) setIsPlanPickerOpen(false);
        else onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, isPlanPickerOpen, onClose]);

  const progress = useMemo(() => {
    let coreDoneHours = 0;
    let coreDoneCount = 0;
    let electiveDoneHours = 0;
    let readyCount = 0;

    for (const lvl of activePlan.levels) {
      for (const c of lvl.courses) {
        const isDone = completedCodes.has(c.code);
        if (isDone) {
          coreDoneHours += c.hours;
          coreDoneCount += 1;
        } else {
          const missing = getMissingPrerequisites(c, completedCodes, activePlan);
          const match = findBankCourseForPlanCourse(c, scopedBank);
          if (missing.length === 0 && match) {
            readyCount += 1;
          }
        }
      }
    }

    const groupStats = new Map<
      string,
      { rawHours: number; cappedHours: number; doneCount: number }
    >();
    for (const grp of activePlan.electiveGroups) {
      let rawHours = 0;
      let doneCount = 0;
      for (const c of grp.courses) {
        if (completedCodes.has(c.code)) {
          rawHours += c.hours;
          doneCount += 1;
        }
      }
      const cappedHours = Math.min(rawHours, grp.requiredHours);
      const isGroupDone = cappedHours >= grp.requiredHours;
      if (!isGroupDone) {
        for (const c of grp.courses) {
          if (completedCodes.has(c.code)) continue;
          const missing = getMissingPrerequisites(c, completedCodes, activePlan);
          const match = findBankCourseForPlanCourse(c, scopedBank);
          if (missing.length === 0 && match) {
            readyCount += 1;
          }
        }
      }
      electiveDoneHours += cappedHours;
      groupStats.set(grp.id, { rawHours, cappedHours, doneCount });
    }

    const totalDoneHours = coreDoneHours + electiveDoneHours;
    const remainingHours = Math.max(0, activePlan.totalHours - totalDoneHours);
    const pct = Math.min(
      100,
      Math.round((totalDoneHours / Math.max(1, activePlan.totalHours)) * 100)
    );

    return {
      coreDoneHours,
      coreDoneCount,
      electiveDoneHours,
      totalDoneHours,
      remainingHours,
      pct,
      readyCount,
      groupStats,
    };
  }, [activePlan, completedCodes, scopedBank]);

  const inlineLevelGroupsByLevel = useMemo(() => {
    const map = new Map<number, StudyPlanElectiveGroup[]>();
    for (const lvl of activePlan.levels) {
      const linked = activePlan.electiveGroups.filter((g) => g.level === lvl.level);
      if (linked.length > 0) map.set(lvl.level, linked);
    }
    return map;
  }, [activePlan]);

  const inlineGroupIds = useMemo(() => {
    const ids = new Set<string>();
    for (const list of inlineLevelGroupsByLevel.values()) {
      for (const g of list) ids.add(g.id);
    }
    return ids;
  }, [inlineLevelGroupsByLevel]);

  const standaloneElectives = useMemo(
    () => activePlan.electiveGroups.filter((g) => !inlineGroupIds.has(g.id)),
    [activePlan.electiveGroups, inlineGroupIds]
  );

  // Per-level summaries used by both sidebar jump rail and section headers
  const levelSummaries = useMemo(() => {
    return activePlan.levels.map((lvl) => {
      const inlineGroups = inlineLevelGroupsByLevel.get(lvl.level) ?? [];
      const doneCoreHours = lvl.courses.reduce(
        (sum, c) => sum + (completedCodes.has(c.code) ? c.hours : 0),
        0
      );
      const doneCoreCount = lvl.courses.filter((c) => completedCodes.has(c.code)).length;
      const doneInlineHours = inlineGroups.reduce((sum, g) => {
        const st = progress.groupStats.get(g.id);
        return sum + (st?.cappedHours ?? 0);
      }, 0);
      const inlineReqHours = inlineGroups.reduce((sum, g) => sum + g.requiredHours, 0);
      const totalHours = (lvl.courses.length > 0 ? lvl.hours : 0) + inlineReqHours;
      const doneHours = doneCoreHours + doneInlineHours;
      const allCoreDone = lvl.courses.length > 0 && doneCoreCount === lvl.courses.length;
      const allInlineDone = inlineGroups.every((g) => {
        const st = progress.groupStats.get(g.id);
        return (st?.cappedHours ?? 0) >= g.requiredHours;
      });
      const isComplete =
        (lvl.courses.length > 0 || inlineGroups.length > 0) &&
        (lvl.courses.length === 0 ? true : allCoreDone) &&
        allInlineDone;
      const pct =
        totalHours > 0
          ? Math.min(100, Math.round((doneHours / totalHours) * 100))
          : lvl.courses.length > 0
          ? Math.round((doneCoreCount / lvl.courses.length) * 100)
          : 0;

      return {
        level: lvl.level,
        label: lvl.label,
        totalHours,
        doneHours,
        doneCoreCount,
        totalCoreCount: lvl.courses.length,
        allCoreDone,
        isComplete,
        pct,
      };
    });
  }, [activePlan.levels, inlineLevelGroupsByLevel, completedCodes, progress.groupStats]);

  // Smart optional copy across Usul al-Din shared F1-F5 & common electives
  const sharedCopyCandidate = useMemo(() => {
    if (!onMergeCompletedCodes || activePlan.college !== 'كلية أصول الدين والدعوة') {
      return null;
    }
    const others = USUL_DIN_PLANS.filter((p) => p.id !== activePlan.id);
    let best: { sourceLabel: string; codes: string[] } | null = null;
    for (const other of others) {
      const saved = loadCompletedPlanCodesForPlan(other.id);
      if (saved.size === 0) continue;
      const missingShared: string[] = [];
      for (const code of saved) {
        if (USUL_COMMON_COURSE_CODES.has(code) && !completedCodes.has(code)) {
          missingShared.push(code);
        }
      }
      if (missingShared.length === 0) continue;
      const isGeneral = other.id === 'usul-din-general-1447';
      if (
        !best ||
        (isGeneral && missingShared.length >= best.codes.length) ||
        missingShared.length > best.codes.length
      ) {
        best = { sourceLabel: other.shortLabel, codes: missingShared };
      }
    }
    return best;
  }, [activePlan.college, activePlan.id, completedCodes, onMergeCompletedCodes]);

  const prereqEntries = useMemo(() => {
    const items: { course: StudyPlanCourse; contextLabel: string }[] = [];
    for (const lvl of activePlan.levels) {
      for (const c of lvl.courses) {
        if (c.prerequisites.length > 0) {
          items.push({ course: c, contextLabel: lvl.label });
        }
      }
    }
    for (const grp of activePlan.electiveGroups) {
      for (const c of grp.courses) {
        if (c.prerequisites.length > 0) {
          items.push({ course: c, contextLabel: grp.title });
        }
      }
    }
    return items;
  }, [activePlan]);

  const normQuery = useMemo(() => normalizeArabicName(search.trim()), [search]);
  const normPickerQuery = useMemo(
    () => normalizeArabicName(pickerSearch.trim()),
    [pickerSearch]
  );

  const filteredPlanGroups = useMemo(() => {
    return STUDY_PLAN_GROUPS.filter(
      (grp) => pickerCollege === 'all' || grp.college === pickerCollege
    )
      .map((grp) => ({
        ...grp,
        plans: grp.plans.filter((plan) => {
          if (!normPickerQuery) return true;
          const hay = normalizeArabicName(
            `${grp.college} ${plan.program} ${plan.shortLabel} ${plan.title}`
          );
          return hay.includes(normPickerQuery);
        }),
      }))
      .filter((grp) => grp.plans.length > 0);
  }, [pickerCollege, normPickerQuery]);

  const matchesFilter = (
    course: StudyPlanCourse,
    isElectiveGroupDone: boolean
  ): boolean => {
    const isDone = completedCodes.has(course.code);
    const missing = getMissingPrerequisites(course, completedCodes, activePlan);
    const match = findBankCourseForPlanCourse(course, scopedBank);

    if (normQuery) {
      const hay = normalizeArabicName(`${course.code} ${course.title}`);
      if (!hay.includes(normQuery)) return false;
    }

    if (onlyRemaining && (isDone || isElectiveGroupDone)) {
      return false;
    }

    if (viewTab === 'ready') {
      return !isDone && !isElectiveGroupDone && missing.length === 0 && Boolean(match);
    }
    return true;
  };

  const toggleLevelCollapsed = (levelNum: number) => {
    setCollapsedLevels((prev) => {
      const next = new Set(prev);
      if (next.has(levelNum)) next.delete(levelNum);
      else next.add(levelNum);
      return next;
    });
  };

  const allLevelsCollapsed =
    activePlan.levels.length > 0 && collapsedLevels.size >= activePlan.levels.length;

  const handleToggleAllLevels = () => {
    if (allLevelsCollapsed) {
      setCollapsedLevels(new Set());
    } else {
      setCollapsedLevels(new Set(activePlan.levels.map((l) => l.level)));
    }
  };

  const handleToggleSemesterComplete = (
    e: React.MouseEvent,
    courses: StudyPlanCourse[],
    allDone: boolean
  ) => {
    e.stopPropagation();
    if (courses.length === 0) return;
    if (allDone) {
      for (const c of courses) {
        if (completedCodes.has(c.code)) onToggleCompleted(c.code);
      }
    } else {
      const pending = courses
        .filter((c) => !completedCodes.has(c.code))
        .map((c) => c.code);
      if (onMergeCompletedCodes) {
        onMergeCompletedCodes(pending);
      } else {
        for (const code of pending) onToggleCompleted(code);
      }
    }
  };

  const jumpToSection = (targetId: string, levelNum?: number) => {
    if (viewTab === 'prereqs' || (levelNum !== undefined && viewTab === 'electives')) {
      setViewTab('all');
    } else if (targetId === 'plan-electives-anchor' && viewTab === 'levels') {
      setViewTab('all');
    }
    if (levelNum !== undefined) {
      setCollapsedLevels((prev) => {
        if (!prev.has(levelNum)) return prev;
        const next = new Set(prev);
        next.delete(levelNum);
        return next;
      });
    }
    setActiveJumpTarget(targetId);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  };

  const handleCopyShared = () => {
    if (!sharedCopyCandidate || !onMergeCompletedCodes) return;
    onMergeCompletedCodes(sharedCopyCandidate.codes);
    setCopiedNotice(
      `تم نسخ ${sharedCopyCandidate.codes.length} مادة مشتركة من ${sharedCopyCandidate.sourceLabel}`
    );
    setTimeout(() => setCopiedNotice(null), 2600);
  };

  const handlePickPlan = (planId: string) => {
    if (planId !== activePlan.id) {
      onChangePlan(planId);
    }
    setIsPlanPickerOpen(false);
    setPickerSearch('');
  };

  const resetActiveFilters = () => {
    setSearch('');
    setOnlyRemaining(false);
    setViewTab('all');
  };

  if (!isOpen) return null;

  const isPrereqsUnverified = activePlan.prerequisitesVerified === false;

  const renderPrereqWarningBanner = (contextText?: string) => (
    <div
      role="alert"
      className="rounded-xl border border-amber-300/80 dark:border-amber-700/70 bg-amber-50/80 dark:bg-amber-950/30 px-4 py-3 flex items-start gap-3 text-xs text-amber-900 dark:text-amber-200 leading-relaxed"
    >
      <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
      <div className="space-y-0.5">
        <p className="font-bold">تنبيه المتطلبات السابقة — يُرجى المراجعة من نظام بانر</p>
        <p className="text-[11px] text-amber-800/95 dark:text-amber-200/90">
          {contextText || activePlan.prerequisitesNote}
        </p>
      </div>
    </div>
  );

  // Clean hairline-divided academic ledger row (full untruncated title, comfortable touch targets)
  const renderCourseRow = (course: StudyPlanCourse, groupDone = false) => {
    const isDone = completedCodes.has(course.code);
    const missing = getMissingPrerequisites(course, completedCodes, activePlan);
    const bankMatch = findBankCourseForPlanCourse(course, scopedBank);
    const bankKey = bankMatch ? getCourseKey(bankMatch) : null;
    const isAdded = bankKey ? activeKeySet.has(bankKey) : false;
    const openCount = bankMatch
      ? bankMatch.sections.filter((s) => !s.isClosed).length
      : 0;
    const locked = !isDone && missing.length > 0;

    return (
      <div
        key={course.code}
        className={`group flex items-start sm:items-center gap-3 px-4 py-2.5 sm:py-3 transition-colors ${
          isDone
            ? 'bg-emerald-50/55 dark:bg-emerald-950/25 hover:bg-emerald-50/90 dark:hover:bg-emerald-950/40'
            : isAdded
            ? 'bg-teal-50/70 dark:bg-teal-950/35 hover:bg-teal-50 dark:hover:bg-teal-950/50'
            : locked
            ? 'bg-slate-100/75 dark:bg-slate-900/65 hover:bg-slate-100 dark:hover:bg-slate-800/55'
            : 'bg-white dark:bg-slate-900 hover:bg-teal-50/40 dark:hover:bg-slate-800/60'
        }`}
      >
        {/* Checkbox button with comfortable hit area */}
        <button
          type="button"
          onClick={() => onToggleCompleted(course.code)}
          aria-pressed={isDone}
          aria-label={isDone ? `إلغاء إكمال ${course.title}` : `تحديد ${course.title} كمكتمل`}
          className="mt-0.5 sm:mt-0 w-7 h-7 -m-1 rounded-lg flex items-center justify-center shrink-0 cursor-pointer hover:bg-teal-100/70 dark:hover:bg-teal-900/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500/40"
        >
          <span
            className={`w-4.5 h-4.5 rounded-md border flex items-center justify-center transition-colors ${
              isDone
                ? 'bg-emerald-600 border-emerald-600 dark:bg-emerald-500 dark:border-emerald-500 text-white'
                : 'border-slate-400/80 dark:border-slate-500 bg-white dark:bg-slate-900 group-hover:border-teal-600'
            }`}
          >
            {isDone && <Check className="w-3 h-3" strokeWidth={3} />}
          </span>
        </button>

        {/* Main title + secondary inline notes */}
        <div
          onClick={() => onToggleCompleted(course.code)}
          className="flex-1 min-w-0 cursor-pointer select-none"
        >
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <span
              className={`text-[13px] sm:text-sm font-bold leading-snug ${
                isDone
                  ? 'text-emerald-900/80 dark:text-emerald-200/85 line-through decoration-emerald-600/50'
                  : locked
                  ? 'text-slate-600 dark:text-slate-300'
                  : 'text-slate-950 dark:text-white'
              }`}
            >
              {course.title}
            </span>
            <span className="sm:hidden text-[11px] font-medium tabular-nums whitespace-nowrap inline-flex items-center gap-1">
              <span className="text-slate-500 dark:text-slate-400">{course.code}</span>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">·</span>
              <span className="font-bold text-teal-700 dark:text-teal-300">
                {course.hours > 0 ? `${course.hours} س` : 'تدريب'}
              </span>
            </span>
          </div>

          <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] leading-snug">
            <span className="sm:hidden text-slate-500 dark:text-slate-400 tabular-nums">
              {isDone ? (
                <span className="font-semibold text-emerald-700 dark:text-emerald-400">مكتمل</span>
              ) : bankMatch ? (
                <span
                  className={
                    openCount > 0
                      ? 'font-semibold text-emerald-700 dark:text-emerald-400'
                      : 'font-semibold text-rose-600 dark:text-rose-400'
                  }
                >
                  {openCount > 0
                    ? `${openCount} شعب مفتوحة`
                    : `${bankMatch.sections.length} شعب مغلقة`}
                </span>
              ) : (
                'غير مطروح'
              )}
              {!isDone && groupDone && !isAdded ? ' · مستوفى' : ''}
            </span>

            {locked && (
              <span className="inline-flex items-center gap-1 text-amber-700 dark:text-amber-300 font-medium">
                <Lock className="w-3 h-3 shrink-0" />
                <span>يتطلب: {missing.map((m) => m.title).join('، ')}</span>
              </span>
            )}

            {course.note && (
              <span className="inline-flex items-center gap-1 text-amber-700 dark:text-amber-300 font-medium">
                <AlertCircle className="w-3 h-3 shrink-0" />
                <span>{course.note}</span>
              </span>
            )}
          </div>
        </div>

        {/* Desktop aligned metadata columns: muted code, accent hours, semantic status */}
        <span className="hidden sm:block w-24 text-right text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums whitespace-nowrap shrink-0">
          {course.code}
        </span>

        <span
          className={`hidden sm:block w-14 text-right text-xs font-bold tabular-nums whitespace-nowrap shrink-0 ${
            isDone
              ? 'text-emerald-700 dark:text-emerald-400'
              : 'text-teal-700 dark:text-teal-300'
          }`}
        >
          {course.hours > 0 ? `${course.hours} س` : 'تدريب'}
        </span>

        <div className="hidden md:flex w-28 justify-end items-center text-[11px] font-semibold tabular-nums whitespace-nowrap shrink-0">
          {isDone ? (
            <span className="text-emerald-700 dark:text-emerald-400">مكتمل</span>
          ) : bankMatch ? (
            <span
              className={
                openCount > 0
                  ? 'text-emerald-700 dark:text-emerald-400'
                  : 'text-rose-600 dark:text-rose-400'
              }
            >
              {openCount > 0
                ? `${openCount} مفتوحة`
                : `${bankMatch.sections.length} مغلقة`}
            </span>
          ) : groupDone ? (
            <span className="text-emerald-700 dark:text-emerald-400">مستوفى</span>
          ) : (
            <span className="font-normal text-slate-400 dark:text-slate-500">غير مطروح</span>
          )}
        </div>

        {/* Action button column (consistent width for crisp vertical alignment) */}
        <div className="no-print w-auto sm:w-24 flex justify-end shrink-0">
          {!isDone && bankMatch && bankKey ? (
            isAdded ? (
              <button
                type="button"
                onClick={() => onRemoveCourse(bankKey)}
                aria-label={`إزالة ${course.title} من الجدول`}
                title="في جدولك — اضغط للإزالة"
                className="h-8 px-2.5 sm:px-3 rounded-lg bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 text-teal-800 dark:text-teal-300 text-xs font-bold inline-flex items-center gap-1 hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200 dark:hover:bg-rose-950/40 dark:hover:text-rose-300 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                <span className="hidden sm:inline">في الجدول</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onAddCourse(bankMatch)}
                aria-label={`إضافة ${course.title} إلى الجدول`}
                title="إضافة إلى الجدول"
                className="h-8 px-2.5 sm:px-3 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold inline-flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Plus className="w-3.5 h-3.5" strokeWidth={2.5} />
                <span className="hidden sm:inline">إضافة</span>
              </button>
            )
          ) : (
            <span className="hidden sm:inline-block h-8" aria-hidden="true" />
          )}
        </div>
      </div>
    );
  };

  const renderElectiveGroupContent = (
    grp: StudyPlanElectiveGroup,
    nested = false
  ) => {
    const st = progress.groupStats.get(grp.id) ?? {
      rawHours: 0,
      cappedHours: 0,
      doneCount: 0,
    };
    const isGroupDone = st.cappedHours >= grp.requiredHours;
    const visibleCourses = grp.courses.filter((c) => matchesFilter(c, isGroupDone));
    if (visibleCourses.length === 0) return null;

    const requirementNote =
      grp.cohortNote ||
      grp.requiredCountNote ||
      (grp.mandatory
        ? 'متطلب إجباري'
        : grp.requiredCount
        ? `مطلوب ${grp.requiredCount} ${grp.requiredCount === 1 ? 'مقرر' : 'مقررات'} من ${grp.courses.length}`
        : undefined);

    return (
      <div
        key={grp.id}
        className={
          nested
            ? 'border-t border-dashed border-teal-300 dark:border-teal-800/80'
            : 'rounded-xl border border-slate-300/90 dark:border-slate-700/80 overflow-hidden bg-white dark:bg-slate-900 shadow-xs'
        }
      >
        <div
          className={`flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b ${
            isGroupDone
              ? 'bg-emerald-50 dark:bg-emerald-950/35 border-emerald-200 dark:border-emerald-900/70'
              : nested
              ? 'bg-teal-50/75 dark:bg-teal-950/30 border-teal-200/80 dark:border-teal-900/60'
              : 'bg-slate-200/75 dark:bg-slate-800/85 border-slate-300/80 dark:border-slate-700'
          }`}
        >
          <div className="min-w-0 space-y-0.5">
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
              <h4 className="text-[13px] font-extrabold text-slate-900 dark:text-white">
                {grp.title}
              </h4>
              {nested && (
                <span className="text-[11px] font-semibold text-teal-800 dark:text-teal-300">
                  اختياري ضمن هذا المستوى
                </span>
              )}
            </div>
            {requirementNote && (
              <p className="text-[11px] text-slate-600 dark:text-slate-300">
                {requirementNote}
              </p>
            )}
          </div>
          <span
            className={`inline-flex items-center gap-1 text-xs font-extrabold tabular-nums whitespace-nowrap ${
              isGroupDone
                ? 'text-emerald-700 dark:text-emerald-400'
                : 'text-slate-800 dark:text-slate-200'
            }`}
          >
            {isGroupDone && <Check className="w-3.5 h-3.5" strokeWidth={2.5} />}
            <span>
              {st.cappedHours} / {grp.requiredHours} س
              {st.rawHours > grp.requiredHours ? ` (${st.rawHours} س محددة)` : ''}
            </span>
          </span>
        </div>

        <div className="divide-y divide-slate-200 dark:divide-slate-800">
          {visibleCourses.map((c) => renderCourseRow(c, isGroupDone))}
        </div>
      </div>
    );
  };

  const tabs: { id: PlanViewTab; label: string }[] = [
    { id: 'all', label: 'الكل' },
    { id: 'levels', label: `المستويات (${activePlan.totalLevels})` },
    ...(activePlan.electiveGroups.length > 0
      ? [{ id: 'electives' as const, label: 'الاختياري' }]
      : []),
    { id: 'ready', label: 'متاحة للتسجيل' },
    { id: 'prereqs', label: 'المتطلبات' },
  ];

  const showLevels = viewTab !== 'electives' && viewTab !== 'prereqs';
  const showElectives = viewTab !== 'levels' && viewTab !== 'prereqs';

  // Build visible sections list so we can render a proper empty state if filters match nothing
  const renderedLevelSections = showLevels
    ? activePlan.levels
        .map((lvl) => {
          const inlineGroups = inlineLevelGroupsByLevel.get(lvl.level) ?? [];
          const visibleCourses = lvl.courses.filter((c) => matchesFilter(c, false));
          const renderedGroups = inlineGroups
            .map((g) => renderElectiveGroupContent(g, true))
            .filter(Boolean);
          if (visibleCourses.length === 0 && renderedGroups.length === 0) return null;

          const summary = levelSummaries.find((s) => s.level === lvl.level)!;
          const isCollapsed = !normQuery && viewTab !== 'ready' && collapsedLevels.has(lvl.level);

          return (
            <section
              key={lvl.level}
              id={`plan-level-${lvl.level}`}
              className="scroll-mt-4 rounded-xl border border-slate-300/90 dark:border-slate-700/80 bg-white dark:bg-slate-900 shadow-xs overflow-hidden"
            >
              <div
                onClick={() => toggleLevelCollapsed(lvl.level)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleLevelCollapsed(lvl.level);
                  }
                }}
                aria-expanded={!isCollapsed}
                className={`px-4 py-3 flex items-center justify-between gap-3 cursor-pointer select-none transition-colors ${
                  isCollapsed ? '' : 'border-b'
                } ${
                  summary.isComplete
                    ? 'bg-emerald-50 dark:bg-emerald-950/35 border-emerald-200 dark:border-emerald-900/70 hover:bg-emerald-100/70 dark:hover:bg-emerald-950/50'
                    : 'bg-teal-50/90 dark:bg-teal-950/35 border-teal-200/85 dark:border-teal-900/60 hover:bg-teal-100/70 dark:hover:bg-teal-950/50'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`w-7 h-7 rounded-lg text-xs font-extrabold flex items-center justify-center shrink-0 tabular-nums shadow-xs ${
                      summary.isComplete
                        ? 'bg-emerald-600 text-white'
                        : 'bg-teal-700 text-white'
                    }`}
                  >
                    {summary.isComplete ? (
                      <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                    ) : (
                      lvl.level
                    )}
                  </span>

                  <div className="min-w-0">
                    <h3 className="text-sm font-extrabold text-slate-950 dark:text-white truncate">
                      {lvl.label}
                    </h3>
                    <div className="text-[11px] tabular-nums flex items-center gap-1.5">
                      <span
                        className={`font-bold ${
                          summary.isComplete
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-teal-800 dark:text-teal-300'
                        }`}
                      >
                        {summary.totalHours > 0
                          ? `${summary.doneHours} / ${summary.totalHours} س`
                          : `${summary.doneCoreCount} / ${summary.totalCoreCount} مقرر`}
                      </span>
                      {lvl.courses.length > 0 && (
                        <>
                          <span aria-hidden="true" className="text-slate-400 dark:text-slate-600">·</span>
                          <span className="font-medium text-slate-500 dark:text-slate-400">
                            {lvl.courses.length} مقررات
                          </span>
                        </>
                      )}
                      {summary.isComplete && (
                        <>
                          <span aria-hidden="true" className="text-emerald-400/80">·</span>
                          <span className="font-bold text-emerald-700 dark:text-emerald-400">
                            مكتمل
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {lvl.courses.length > 0 && !normQuery && viewTab !== 'ready' && (
                    <button
                      type="button"
                      onClick={(e) =>
                        handleToggleSemesterComplete(e, lvl.courses, summary.allCoreDone)
                      }
                      className="no-print hidden sm:inline-flex items-center gap-1 h-7 px-2.5 rounded-lg text-[11px] font-bold bg-white/80 dark:bg-slate-900/70 text-teal-800 dark:text-teal-300 hover:bg-white dark:hover:bg-slate-800 border border-teal-200/80 dark:border-teal-800/80 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <CheckCheck className="w-3.5 h-3.5" />
                      <span>{summary.allCoreDone ? 'إلغاء الفصل' : 'إنجاز الفصل'}</span>
                    </button>
                  )}

                  <div className="hidden md:block w-16 h-1.5 rounded-full bg-teal-200/70 dark:bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full transition-[width] duration-200 ${
                        summary.isComplete ? 'bg-emerald-600' : 'bg-teal-700 dark:bg-teal-400'
                      }`}
                      style={{ width: `${summary.pct}%` }}
                    />
                  </div>

                  <ChevronDown
                    className={`no-print w-4 h-4 text-teal-700 dark:text-teal-300 transition-transform duration-200 ${
                      isCollapsed ? '' : 'rotate-180'
                    }`}
                  />
                </div>
              </div>

              {!isCollapsed && (
                <>
                  {visibleCourses.length > 0 && (
                    <>
                      <div className="hidden sm:flex items-center gap-3 px-4 py-1.5 bg-slate-100/90 dark:bg-slate-950/50 border-b border-slate-200 dark:border-slate-800 text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                        <span className="w-5 shrink-0" aria-hidden="true" />
                        <span className="flex-1 min-w-0">المقرر</span>
                        <span className="w-24 text-right shrink-0">الرمز</span>
                        <span className="w-14 text-right shrink-0">الساعات</span>
                        <span className="hidden md:block w-28 text-left shrink-0">الحالة</span>
                        <span className="no-print w-24 text-left shrink-0">الجدول</span>
                      </div>
                      <div className="divide-y divide-slate-200 dark:divide-slate-800">
                        {visibleCourses.map((c) => renderCourseRow(c, false))}
                      </div>
                    </>
                  )}
                  {renderedGroups.length > 0 && <div>{renderedGroups}</div>}
                </>
              )}
            </section>
          );
        })
        .filter(Boolean)
    : [];

  const electiveSourceList =
    viewTab === 'electives' ? activePlan.electiveGroups : standaloneElectives;
  const renderedElectiveSections = showElectives
    ? electiveSourceList
        .map((grp) => renderElectiveGroupContent(grp, false))
        .filter(Boolean)
    : [];

  const hasVisibleBodyContent =
    viewTab === 'prereqs' ||
    renderedLevelSections.length > 0 ||
    renderedElectiveSections.length > 0;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="study-plan-title"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-[2px] p-0 sm:p-4 lg:p-5 flex items-center justify-center"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-7xl h-full sm:h-[94vh] flex flex-col sm:rounded-2xl border-0 sm:border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden"
      >

        {/* Full-Screen Plan Directory Picker */}
        {isPlanPickerOpen ? (
          <div className="flex-1 flex flex-col min-h-0 bg-slate-100 dark:bg-slate-950">
            <div className="px-4 sm:px-6 py-4 border-b border-teal-800/60 dark:border-slate-800 bg-teal-900 dark:bg-slate-950 text-white flex items-center justify-between gap-3 shrink-0">
              <div className="min-w-0">
                <h2
                  id="study-plan-title"
                  className="text-base font-extrabold text-white truncate"
                >
                  اختر الكلية والبرنامج الدراسي
                </h2>
                <p className="text-xs text-teal-100/85 tabular-nums">
                  {totalPlansCount} برنامجاً عبر {STUDY_PLAN_GROUPS.length} كليات · حفظ مستقل لكل خطة
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsPlanPickerOpen(false)}
                  className="h-9 px-3.5 rounded-lg border border-white/25 bg-white/15 hover:bg-white/25 text-xs font-bold text-white cursor-pointer whitespace-nowrap transition-colors"
                >
                  عودة للخطة
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="إغلاق الخطة الدراسية"
                  className="w-9 h-9 rounded-lg text-teal-100 hover:text-white hover:bg-white/15 flex items-center justify-center cursor-pointer transition-colors"
                >
                  <X className="w-4.5 h-4.5" />
                </button>
              </div>
            </div>

            <div className="px-4 sm:px-6 py-3 border-b border-slate-300/80 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 shrink-0">
              <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-200/85 dark:bg-slate-800 overflow-x-auto max-w-full">
                <button
                  type="button"
                  onClick={() => setPickerCollege('all')}
                  className={`h-8 px-3 rounded-md text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                    pickerCollege === 'all'
                      ? 'bg-teal-700 text-white shadow-xs'
                      : 'text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
                  }`}
                >
                  الكل ({totalPlansCount})
                </button>
                {STUDY_PLAN_GROUPS.map((grp) => (
                  <button
                    key={grp.college}
                    type="button"
                    onClick={() => setPickerCollege(grp.college)}
                    className={`h-8 px-3 rounded-md text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                      pickerCollege === grp.college
                        ? 'bg-teal-700 text-white shadow-xs'
                        : 'text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
                    }`}
                  >
                    {COLLEGE_SHORT_LABELS[grp.college] || grp.college} ({grp.plans.length})
                  </button>
                ))}
              </div>

              <div className="relative w-full sm:w-64 shrink-0">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={pickerSearch}
                  onChange={(e) => setPickerSearch(e.target.value)}
                  placeholder="ابحث عن كلية أو تخصص..."
                  className="w-full h-9 pr-9 pl-8 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:bg-white dark:focus:bg-slate-900"
                />
                {pickerSearch && (
                  <button
                    type="button"
                    onClick={() => setPickerSearch('')}
                    aria-label="مسح البحث"
                    className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-5 space-y-6">
              {filteredPlanGroups.length === 0 ? (
                <div className="py-16 text-center space-y-3">
                  <p className="text-sm font-bold text-slate-700 dark:text-slate-200">
                    لا توجد خطة مطابقة لبحثك
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setPickerSearch('');
                      setPickerCollege('all');
                    }}
                    className="h-9 px-4 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold cursor-pointer"
                  >
                    عرض جميع الخطط
                  </button>
                </div>
              ) : (
                filteredPlanGroups.map((group) => (
                  <section key={group.college} className="space-y-2.5">
                    <div className="flex items-baseline justify-between gap-2 pb-1.5 border-b border-slate-200 dark:border-slate-800">
                      <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                        {group.college}
                      </h3>
                      <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                        {group.plans.length === 1
                          ? 'برنامج واحد'
                          : `${group.plans.length} برامج`}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
                      {group.plans.map((plan) => {
                        const isSelected = plan.id === activePlan.id;
                        const savedCount = savedStatsByPlanId.get(plan.id) ?? 0;
                        const roughPct = Math.min(
                          100,
                          Math.round((savedCount / Math.max(1, plan.totalCourses)) * 100)
                        );
                        return (
                          <button
                            key={plan.id}
                            type="button"
                            onClick={() => handlePickPlan(plan.id)}
                            className={`rounded-xl border px-4 py-3.5 text-right transition-colors cursor-pointer flex flex-col justify-between gap-2.5 shadow-xs ${
                              isSelected
                                ? 'border-teal-700 dark:border-teal-400 bg-teal-50 dark:bg-teal-950/45'
                                : 'border-slate-300/90 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-teal-500 dark:hover:border-teal-600'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0 space-y-1">
                                <div className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
                                  {plan.program}
                                </div>
                                <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums flex flex-wrap items-center gap-x-1.5">
                                  <span>{plan.shortLabel}</span>
                                  <span aria-hidden="true">·</span>
                                  <span>{plan.totalLevels} مستويات</span>
                                  <span aria-hidden="true">·</span>
                                  <span>{plan.totalHours} س</span>
                                </div>
                              </div>
                              {isSelected && (
                                <Check
                                  className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0 mt-1"
                                  strokeWidth={2.5}
                                />
                              )}
                            </div>

                            {savedCount > 0 && (
                              <div className="space-y-1">
                                <div className="flex items-center justify-between text-[11px] font-semibold text-teal-700 dark:text-teal-400 tabular-nums">
                                  <span>{savedCount} مادة محفوظة</span>
                                  <span>{roughPct}%</span>
                                </div>
                                <div className="h-1 w-full rounded-full bg-teal-100 dark:bg-teal-950 overflow-hidden">
                                  <div
                                    className="h-full bg-teal-700 dark:bg-teal-500"
                                    style={{ width: `${roughPct}%` }}
                                  />
                                </div>
                              </div>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </section>
                ))
              )}
            </div>
          </div>
        ) : (
          /* Main Two-Pane Study Plan Workspace */
          <div className="flex-1 flex flex-col lg:flex-row min-h-0">
            {/* Desktop Right Sidebar Rail (Theme-native deep anchor) */}
            <aside className="no-print hidden lg:flex lg:w-[276px] shrink-0 flex-col border-l border-teal-800/70 dark:border-slate-800 bg-teal-900 dark:bg-slate-950 text-white min-h-0">
              {/* Program Identity */}
              <div className="px-5 pt-5 pb-4 border-b border-white/15 dark:border-slate-800 space-y-3">
                <div className="space-y-1">
                  <p className="text-[11px] font-semibold text-teal-200/90 leading-snug">
                    {activePlan.college}
                  </p>
                  <h2
                    id="study-plan-title"
                    className="text-[15px] font-extrabold text-white leading-snug"
                  >
                    {activePlan.program}
                  </h2>
                  <p className="text-[11px] text-slate-300/90 tabular-nums">
                    {activePlan.shortLabel} · {activePlan.totalLevels} مستويات
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setIsPlanPickerOpen(true)}
                  className="w-full h-9 px-3 rounded-lg border border-white/25 bg-white/12 hover:bg-white/22 text-xs font-bold text-white flex items-center justify-between cursor-pointer transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <Layers className="w-3.5 h-3.5 text-teal-200" />
                    <span>تغيير الخطة ({totalPlansCount})</span>
                  </span>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-300" />
                </button>
              </div>

              {/* Primary Progress Focal Anchor */}
              <div className="px-5 py-4 border-b border-white/15 dark:border-slate-800 space-y-3">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-3xl font-extrabold text-white tabular-nums tracking-tight">
                    {progress.pct}%
                  </span>
                  <span className="text-xs font-semibold text-slate-200 tabular-nums">
                    {progress.totalDoneHours} / {activePlan.totalHours} س
                  </span>
                </div>

                <div className="h-2 w-full rounded-full bg-white/20 overflow-hidden">
                  <div
                    className="h-full bg-emerald-400 rounded-full transition-[width] duration-300"
                    style={{ width: `${progress.pct}%` }}
                  />
                </div>

                <div className="grid grid-cols-2 gap-x-3 gap-y-2.5 pt-1 text-[11px] tabular-nums">
                  <div>
                    <div className="text-slate-300/85">المتبقي</div>
                    <div className="font-bold text-white">
                      {progress.remainingHours} ساعة
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-300/85">متاحة حالياً</div>
                    <div className="font-bold text-emerald-300">
                      {progress.readyCount} مقرر
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-300/85">الإجبارية</div>
                    <div className="font-bold text-teal-100">
                      {progress.coreDoneHours} / {activePlan.coreHours} س
                    </div>
                  </div>
                  {activePlan.electiveRequiredHours > 0 && (
                    <div>
                      <div className="text-slate-300/85">الاختياري</div>
                      <div className="font-bold text-amber-200">
                        {progress.electiveDoneHours} / {activePlan.electiveRequiredHours} س
                      </div>
                    </div>
                  )}
                </div>

                {copiedNotice ? (
                  <p className="text-[11px] font-bold text-emerald-300 inline-flex items-center gap-1 pt-0.5">
                    <Check className="w-3.5 h-3.5 shrink-0" />
                    <span>{copiedNotice}</span>
                  </p>
                ) : sharedCopyCandidate ? (
                  <button
                    type="button"
                    onClick={handleCopyShared}
                    className="w-full h-8 px-2.5 rounded-lg border border-teal-300/40 bg-teal-300/15 hover:bg-teal-300/25 text-[11px] font-bold text-white inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <Copy className="w-3 h-3 shrink-0" />
                    <span className="truncate">
                      نسخ المشترك ({sharedCopyCandidate.codes.length})
                    </span>
                  </button>
                ) : null}
              </div>

              {/* Semester Quick-Jump List */}
              <nav
                aria-label="الانتقال السريع بين المستويات"
                className="flex-1 overflow-y-auto px-3 py-3 space-y-0.5"
              >
                <div className="px-2 pb-1.5 text-[11px] font-semibold text-slate-300/80">
                  المستويات الدراسية
                </div>
                {levelSummaries.map((s) => {
                  const targetId = `plan-level-${s.level}`;
                  const isActive = activeJumpTarget === targetId;
                  return (
                    <button
                      key={s.level}
                      type="button"
                      onClick={() => jumpToSection(targetId, s.level)}
                      className={`w-full px-2.5 py-2 rounded-lg flex items-center justify-between gap-2 text-right transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : s.isComplete
                          ? 'text-emerald-200 hover:bg-white/10 hover:text-emerald-100'
                          : 'text-slate-100/90 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          className={`w-5 h-5 rounded text-[11px] font-extrabold flex items-center justify-center shrink-0 tabular-nums ${
                            s.isComplete
                              ? 'bg-emerald-400 text-emerald-950'
                              : 'bg-white/15 text-white'
                          }`}
                        >
                          {s.isComplete ? (
                            <Check className="w-3 h-3" strokeWidth={3} />
                          ) : (
                            s.level
                          )}
                        </span>
                        <span className="text-xs font-semibold truncate">{s.label}</span>
                      </div>
                      <span
                        className={`text-[11px] tabular-nums whitespace-nowrap ${
                          s.isComplete ? 'text-emerald-300 font-semibold' : 'text-slate-300/85'
                        }`}
                      >
                        {s.totalHours > 0
                          ? `${s.doneHours}/${s.totalHours}`
                          : `${s.doneCoreCount}/${s.totalCoreCount}`}
                      </span>
                    </button>
                  );
                })}

                {standaloneElectives.length > 0 && (
                  <button
                    type="button"
                    onClick={() => jumpToSection('plan-electives-anchor')}
                    className={`w-full mt-1 px-2.5 py-2 rounded-lg flex items-center justify-between gap-2 text-right transition-colors cursor-pointer ${
                      activeJumpTarget === 'plan-electives-anchor'
                        ? 'bg-white/20 text-white'
                        : 'text-amber-100 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <span className="text-xs font-semibold truncate">المقررات الاختيارية</span>
                    <span className="text-[11px] text-amber-200/95 tabular-nums whitespace-nowrap">
                      {progress.electiveDoneHours}/{activePlan.electiveRequiredHours}
                    </span>
                  </button>
                )}
              </nav>

              {/* Bottom Utility Action (only shown when user has saved progress) */}
              {completedCodes.size > 0 && !confirmingReset && (
                <div className="px-4 py-3 border-t border-white/15 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => setConfirmingReset(true)}
                    className="w-full h-8 px-2.5 rounded-lg border border-white/25 bg-white/12 hover:bg-rose-500/80 hover:border-rose-400 text-xs font-bold text-white inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>تصفير الإنجاز</span>
                  </button>
                </div>
              )}
            </aside>

            {/* Primary Main Content Area */}
            <div className="flex-1 flex flex-col min-w-0 min-h-0 bg-white dark:bg-slate-900">
              {/* Mobile Top Bar (hidden on lg+) */}
              <div className="no-print lg:hidden bg-teal-900 dark:bg-slate-950 text-white shrink-0">
                <div className="px-4 py-3 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <h2 className="text-sm font-extrabold text-white truncate">
                      {activePlan.program}
                    </h2>
                    <p className="text-[11px] text-teal-100/85 tabular-nums truncate">
                      {activePlan.college} · {progress.totalDoneHours}/{activePlan.totalHours} س (
                      {progress.pct}%)
                    </p>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => setIsPlanPickerOpen(true)}
                      className="h-8 px-2.5 rounded-lg border border-white/25 bg-white/15 text-xs font-bold text-white whitespace-nowrap cursor-pointer"
                    >
                      تغيير
                    </button>
                    {completedCodes.size > 0 && !confirmingReset && (
                      <button
                        type="button"
                        onClick={() => setConfirmingReset(true)}
                        aria-label="تصفير الإنجاز"
                        className="w-8 h-8 rounded-lg border border-white/25 bg-white/15 text-white flex items-center justify-center cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={onClose}
                      aria-label="إغلاق الخطة الدراسية"
                      className="w-8 h-8 rounded-lg text-teal-100 hover:bg-white/15 flex items-center justify-center cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="h-1.5 w-full bg-white/20">
                  <div
                    className="h-full bg-teal-300 dark:bg-teal-400 transition-[width] duration-300"
                    style={{ width: `${progress.pct}%` }}
                  />
                </div>
              </div>

              {/* Desktop Main Toolbar Header */}
              <div className="no-print px-4 sm:px-6 py-3 border-b border-slate-300/80 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col gap-2.5 shrink-0">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-200/85 dark:bg-slate-800 overflow-x-auto max-w-full">
                    {tabs.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setViewTab(t.id)}
                        className={`h-8 px-3.5 rounded-md text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                          viewTab === t.id
                            ? 'bg-teal-700 text-white shadow-xs'
                            : 'text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
                        }`}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="إغلاق الخطة الدراسية"
                    className="hidden lg:inline-flex w-8 h-8 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-200/80 dark:hover:bg-slate-800 items-center justify-center shrink-0 cursor-pointer"
                  >
                    <X className="w-4.5 h-4.5" />
                  </button>
                </div>

                <div className="flex flex-wrap sm:flex-nowrap items-center gap-2">
                  <div className="relative flex-1 min-w-[180px]">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="ابحث برمز المقرر أو اسمه..."
                      className="w-full h-9 pr-9 pl-8 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950/60 focus:bg-white dark:focus:bg-slate-900 text-xs text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/30 transition-colors"
                    />
                    {search && (
                      <button
                        type="button"
                        onClick={() => setSearch('')}
                        aria-label="مسح البحث"
                        className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  {viewTab !== 'prereqs' && viewTab !== 'ready' && (
                    <button
                      type="button"
                      onClick={() => setOnlyRemaining((v) => !v)}
                      aria-pressed={onlyRemaining}
                      className={`h-9 px-3 rounded-lg border text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                        onlyRemaining
                          ? 'border-teal-700 bg-teal-700 text-white'
                          : 'border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-teal-500'
                      }`}
                    >
                      المتبقية فقط
                    </button>
                  )}

                  {showLevels && !normQuery && viewTab !== 'ready' && (
                    <button
                      type="button"
                      onClick={handleToggleAllLevels}
                      title={allLevelsCollapsed ? 'توسيع جميع المستويات' : 'طي جميع المستويات'}
                      className="hidden sm:inline-flex h-9 px-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors"
                    >
                      {allLevelsCollapsed ? (
                        <ChevronsUpDown className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronsDownUp className="w-3.5 h-3.5" />
                      )}
                      <span>{allLevelsCollapsed ? 'توسيع الكل' : 'طي الكل'}</span>
                    </button>
                  )}

                  <div
                    role="group"
                    aria-label="اختيار الفرع"
                    className="h-9 p-1 rounded-lg bg-slate-200/85 dark:bg-slate-800 inline-flex items-center shrink-0"
                  >
                    {(
                      [
                        { id: 'male' as const, label: 'الطلاب' },
                        { id: 'female' as const, label: 'الطالبات' },
                      ]
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => onChangeCampus(opt.id)}
                        className={`h-7 px-3 rounded-md text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                          campus === opt.id
                            ? 'bg-teal-700 text-white shadow-xs'
                            : 'text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Mobile Shared Copy Shortcut */}
              {(copiedNotice || sharedCopyCandidate) && (
                <div className="no-print lg:hidden px-4 py-2 border-b border-slate-200 dark:border-slate-800 bg-teal-50/50 dark:bg-teal-950/25 flex items-center justify-between gap-2 text-xs shrink-0">
                  {copiedNotice ? (
                    <span className="font-bold text-teal-700 dark:text-teal-400 inline-flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" />
                      {copiedNotice}
                    </span>
                  ) : sharedCopyCandidate ? (
                    <button
                      type="button"
                      onClick={handleCopyShared}
                      className="font-bold text-teal-800 dark:text-teal-300 inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>
                        نسخ المشترك من {sharedCopyCandidate.sourceLabel} (
                        {sharedCopyCandidate.codes.length})
                      </span>
                    </button>
                  ) : null}
                </div>
              )}

              {/* Inline Reset Confirmation */}
              {confirmingReset && (
                <div className="no-print px-4 sm:px-6 py-2.5 bg-rose-50 dark:bg-rose-950/40 border-b border-rose-200 dark:border-rose-900/60 flex flex-wrap items-center justify-between gap-2 text-xs shrink-0">
                  <span className="font-semibold text-rose-800 dark:text-rose-200">
                    مسح جميع المواد المحددة كمكتملة في {activePlan.shortLabel} (
                    {completedCodes.size} مادة)؟
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        onResetCompleted();
                        setConfirmingReset(false);
                      }}
                      className="h-8 px-3 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-bold cursor-pointer"
                    >
                      نعم، تصفير
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmingReset(false)}
                      className="h-8 px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 font-semibold cursor-pointer"
                    >
                      إلغاء
                    </button>
                  </div>
                </div>
              )}

              {/* Scrollable Main Content */}
              <div
                ref={scrollBodyRef}
                className="flex-1 overflow-y-auto px-4 sm:px-6 py-4 space-y-5 bg-slate-100 dark:bg-slate-950"
              >
                {viewTab === 'ready' &&
                  isPrereqsUnverified &&
                  renderPrereqWarningBanner(
                    'المقررات الظاهرة هنا مطروحة حالياً ولم تُستبعد بالمتطلبات السابقة لأن قيود هذه الخطة لم تُدرج بعد؛ يُرجى التأكد من المتطلبات السابقة في نظام بانر قبل التسجيل.'
                  )}

                {viewTab === 'prereqs' && (
                  <div className="space-y-4">
                    {isPrereqsUnverified ? (
                      renderPrereqWarningBanner()
                    ) : (
                      <div className="rounded-xl border border-slate-300/90 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xs overflow-hidden">
                        <div className="px-4 py-3 border-b border-teal-200/80 dark:border-teal-900/60 bg-teal-50/90 dark:bg-teal-950/35 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                          <span className="font-bold text-slate-900 dark:text-white">
                            {activePlan.prerequisitesSource || 'سجل المتطلبات السابقة'}:{' '}
                          </span>
                          {activePlan.prerequisitesNote}
                        </div>
                        <div className="divide-y divide-slate-200 dark:divide-slate-800">
                          {prereqEntries
                            .filter(({ course }) => {
                              if (!normQuery) return true;
                              return normalizeArabicName(
                                `${course.code} ${course.title}`
                              ).includes(normQuery);
                            })
                            .map(({ course, contextLabel }) => {
                              const missing = getMissingPrerequisites(
                                course,
                                completedCodes,
                                activePlan
                              );
                              const isDone = completedCodes.has(course.code);
                              return (
                                <div
                                  key={course.code}
                                  className="px-4 py-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-xs"
                                >
                                  <div className="min-w-0">
                                    <span className="font-bold text-slate-900 dark:text-white">
                                      {course.title}
                                    </span>{' '}
                                    <span className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                                      ({course.code} · {contextLabel})
                                    </span>
                                  </div>
                                  <div className="text-[11px] font-semibold">
                                    {isDone ? (
                                      <span className="text-teal-700 dark:text-teal-400">
                                        مكتمل
                                      </span>
                                    ) : missing.length === 0 ? (
                                      <span className="text-emerald-700 dark:text-emerald-400">
                                        متطلباته مستوفاة
                                      </span>
                                    ) : (
                                      <span className="text-amber-700 dark:text-amber-300">
                                        يتطلب:{' '}
                                        {missing
                                          .map((m) => `${m.title} (${m.code})`)
                                          .join('، ')}
                                      </span>
                                    )}
                                  </div>
                                </div>
                              );
                            })}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {!hasVisibleBodyContent ? (
                  <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-6 py-14 text-center space-y-3">
                    <p className="text-sm font-bold text-slate-900 dark:text-white">
                      {viewTab === 'ready'
                        ? `لا توجد مقررات متاحة للتسجيل حالياً لفرع ${campus === 'male' ? 'الطلاب' : 'الطالبات'}`
                        : 'لا توجد مقررات مطابقة للتصفية الحالية'}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
                      {viewTab === 'ready'
                        ? 'جرّب تغيير الفرع أو عرض جميع المقررات لمراجعة المواد المكتملة أو غير المطروحة هذا الفصل.'
                        : 'يمكنك مسح نص البحث أو إلغاء خيار المتبقية فقط لإظهار كل المقررات.'}
                    </p>
                    <button
                      type="button"
                      onClick={resetActiveFilters}
                      className="h-9 px-4 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold cursor-pointer"
                    >
                      عرض كل المقررات
                    </button>
                  </div>
                ) : (
                  <>
                    {renderedLevelSections.length > 0 && (
                      <div className="space-y-4">{renderedLevelSections}</div>
                    )}

                    {renderedElectiveSections.length > 0 && (
                      <div
                        id="plan-electives-anchor"
                        className="scroll-mt-4 space-y-4"
                      >
                        {viewTab === 'all' && (
                          <div className="pt-2 flex items-baseline justify-between gap-2">
                            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                              المقررات الاختيارية والحرة
                            </h3>
                            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
                              {progress.electiveDoneHours} /{' '}
                              {activePlan.electiveRequiredHours} س
                            </span>
                          </div>
                        )}
                        {renderedElectiveSections}
                      </div>
                    )}
                  </>
                )}

                {/* Quiet Source Footer */}
                {viewTab !== 'prereqs' && (
                  <div
                    className={`pt-3 border-t flex items-start gap-2.5 text-[11px] leading-relaxed ${
                      isPrereqsUnverified
                        ? 'border-amber-200 dark:border-amber-800/60 text-amber-800 dark:text-amber-300'
                        : 'border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {isPrereqsUnverified ? (
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 mt-0.5 shrink-0" />
                    ) : (
                      <AlertCircle className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400 mt-0.5 shrink-0" />
                    )}
                    <div className="space-y-0.5">
                      <p
                        className={`font-semibold ${
                          isPrereqsUnverified
                            ? 'text-amber-900 dark:text-amber-200'
                            : 'text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {activePlan.sourceLabel}
                      </p>
                      <p>{activePlan.prerequisitesNote}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
};
