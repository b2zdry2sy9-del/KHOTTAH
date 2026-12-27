import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Check,
  GraduationCap,
  Lock,
  Plus,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';
import type { BankCourse, CampusType, Course } from '../types/schedule';
import {
  SHARIA_STUDY_PLAN_1447,
  findBankCourseForPlanCourse,
  getMissingPrerequisites,
  type StudyPlanCourse,
} from '../data/shariaStudyPlan';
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
  completedCodes: Set<string>;
  onToggleCompleted: (code: string) => void;
  onResetCompleted: () => void;
  onAddCourse: (bankCourse: BankCourse) => void;
  onRemoveCourse: (courseKey: string) => void;
}

type PlanViewTab = 'all' | 'levels' | 'electives' | 'ready' | 'remaining';

export const StudyPlanModal: React.FC<StudyPlanModalProps> = ({
  isOpen,
  onClose,
  courseBank: fullCourseBank,
  activeCourses,
  campus,
  onChangeCampus,
  completedCodes,
  onToggleCompleted,
  onResetCompleted,
  onAddCourse,
  onRemoveCourse,
}) => {
  const [search, setSearch] = useState('');
  const [viewTab, setViewTab] = useState<PlanViewTab>('all');
  const [confirmingReset, setConfirmingReset] = useState(false);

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
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const progress = useMemo(() => {
    let coreDoneHours = 0;
    let coreDoneCount = 0;
    let electiveDoneHours = 0;
    let readyCount = 0;

    for (const lvl of SHARIA_STUDY_PLAN_1447.levels) {
      for (const c of lvl.courses) {
        const isDone = completedCodes.has(c.code);
        if (isDone) {
          coreDoneHours += c.hours;
          coreDoneCount += 1;
        } else {
          const missing = getMissingPrerequisites(c, completedCodes);
          const match = findBankCourseForPlanCourse(c, scopedBank);
          if (missing.length === 0 && match) {
            readyCount += 1;
          }
        }
      }
    }

    const groupStats = new Map<string, { rawHours: number; cappedHours: number; doneCount: number }>();
    for (const grp of SHARIA_STUDY_PLAN_1447.electiveGroups) {
      let rawHours = 0;
      let doneCount = 0;
      for (const c of grp.courses) {
        if (completedCodes.has(c.code)) {
          rawHours += c.hours;
          doneCount += 1;
        } else {
          const missing = getMissingPrerequisites(c, completedCodes);
          const match = findBankCourseForPlanCourse(c, scopedBank);
          if (missing.length === 0 && match) {
            readyCount += 1;
          }
        }
      }
      const cappedHours = Math.min(rawHours, grp.requiredHours);
      electiveDoneHours += cappedHours;
      groupStats.set(grp.id, { rawHours, cappedHours, doneCount });
    }

    const totalDoneHours = coreDoneHours + electiveDoneHours;
    const pct = Math.min(
      100,
      Math.round((totalDoneHours / SHARIA_STUDY_PLAN_1447.totalHours) * 100)
    );

    return {
      coreDoneHours,
      coreDoneCount,
      electiveDoneHours,
      totalDoneHours,
      pct,
      readyCount,
      groupStats,
    };
  }, [completedCodes, scopedBank]);

  const normQuery = useMemo(() => normalizeArabicName(search.trim()), [search]);

  const matchesFilter = (
    course: StudyPlanCourse,
    isElectiveGroupDone: boolean
  ): boolean => {
    const isDone = completedCodes.has(course.code);
    const missing = getMissingPrerequisites(course, completedCodes);
    const match = findBankCourseForPlanCourse(course, scopedBank);

    if (normQuery) {
      const hay = normalizeArabicName(`${course.code} ${course.title}`);
      if (!hay.includes(normQuery)) return false;
    }

    if (viewTab === 'ready') {
      return !isDone && !isElectiveGroupDone && missing.length === 0 && Boolean(match);
    }
    if (viewTab === 'remaining') {
      return !isDone && !isElectiveGroupDone;
    }
    return true;
  };

  if (!isOpen) return null;

  const renderCourseCard = (course: StudyPlanCourse, groupDone = false) => {
    const isDone = completedCodes.has(course.code);
    const missing = getMissingPrerequisites(course, completedCodes);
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
        className={`rounded-lg border px-2.5 py-2 transition-colors flex flex-col gap-0.5 ${
          isDone
            ? 'border-teal-300/80 dark:border-teal-800/70 bg-teal-50/45 dark:bg-teal-950/25'
            : isAdded
            ? 'border-teal-600/60 dark:border-teal-500/60 bg-teal-50/20 dark:bg-slate-900'
            : locked
            ? 'border-slate-200 dark:border-slate-800 bg-slate-50/75 dark:bg-slate-900/50'
            : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-teal-300 dark:hover:border-teal-700'
        }`}
      >
        <div className="flex items-center gap-1.5 min-w-0">
          <button
            type="button"
            onClick={() => onToggleCompleted(course.code)}
            aria-pressed={isDone}
            title={course.title}
            className="flex items-center gap-2 text-right flex-1 min-w-0 cursor-pointer group"
          >
            <span
              className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors ${
                isDone
                  ? 'bg-teal-700 border-teal-700 text-white'
                  : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 group-hover:border-teal-600'
              }`}
            >
              {isDone && <Check className="w-3 h-3" strokeWidth={3} />}
            </span>
            <span
              className={`text-xs font-bold leading-tight truncate flex-1 min-w-0 ${
                isDone
                  ? 'text-teal-900 dark:text-teal-200 line-through decoration-teal-600/50'
                  : 'text-slate-900 dark:text-white'
              }`}
            >
              {course.title}
            </span>
          </button>

          <span className="text-[10px] font-bold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded whitespace-nowrap shrink-0 tabular-nums">
            {course.hours > 0 ? `${course.hours} س` : 'تدريب'}
          </span>

          {!isDone && bankMatch && bankKey && (
            isAdded ? (
              <button
                type="button"
                onClick={() => onRemoveCourse(bankKey)}
                aria-label={`إزالة ${course.title} من الجدول`}
                title="في جدولك — اضغط للإزالة"
                className="w-6 h-6 rounded bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 text-teal-800 dark:text-teal-300 inline-flex items-center justify-center shrink-0 hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200 dark:hover:bg-rose-950/40 dark:hover:text-rose-300 transition-colors cursor-pointer"
              >
                <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onAddCourse(bankMatch)}
                aria-label={`إضافة ${course.title} إلى الجدول`}
                title="أضف للجدول"
                className="w-6 h-6 rounded bg-teal-700 hover:bg-teal-800 text-white inline-flex items-center justify-center shrink-0 transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" strokeWidth={2.5} />
              </button>
            )
          )}
        </div>

        <div className="pr-6 flex items-center gap-1.5 text-[10px] leading-tight text-slate-500 dark:text-slate-400 tabular-nums min-w-0">
          <span className="font-semibold shrink-0">{course.code}</span>
          <span aria-hidden="true">·</span>
          {isDone ? (
            <span className="text-teal-700 dark:text-teal-400 font-semibold truncate">
              مكتمل
            </span>
          ) : bankMatch ? (
            <span
              className={`font-semibold truncate ${
                openCount > 0
                  ? 'text-emerald-700 dark:text-emerald-400'
                  : 'text-rose-600 dark:text-rose-400'
              }`}
            >
              {openCount > 0
                ? `${openCount} مفتوحة`
                : `${bankMatch.sections.length} مغلقة`}
            </span>
          ) : (
            <span className="truncate">غير متوفر</span>
          )}
          {!isDone && groupDone && !isAdded && (
            <>
              <span aria-hidden="true">·</span>
              <span className="text-teal-700 dark:text-teal-400 font-semibold shrink-0">
                مستوفى
              </span>
            </>
          )}
        </div>

        {locked && (
          <div
            title={`يتطلب: ${missing.map((m) => m.title).join('، ')}`}
            className="pr-6 flex items-center gap-1 text-[10px] leading-tight text-amber-700 dark:text-amber-300 min-w-0"
          >
            <Lock className="w-2.5 h-2.5 shrink-0" />
            <span className="truncate">
              يتطلب: {missing.map((m) => m.title).join('، ')}
            </span>
          </div>
        )}
      </div>
    );
  };

  const showLevels = viewTab !== 'electives';
  const showElectives = viewTab !== 'levels';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="study-plan-title"
      onClick={onClose}
      className="no-print fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-[2px] p-2 sm:p-5 flex items-center justify-center"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-6xl h-[90vh] flex flex-col rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden"
      >
        {/* Header */}
        <div className="px-4 sm:px-5 py-2.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-8 h-8 rounded-lg bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800/60 text-teal-700 dark:text-teal-400 flex items-center justify-center shrink-0">
              <GraduationCap className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <h2
                id="study-plan-title"
                className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white truncate"
              >
                الخطة الدراسية — {SHARIA_STUDY_PLAN_1447.college} ({SHARIA_STUDY_PLAN_1447.shortLabel})
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                {SHARIA_STUDY_PLAN_1447.program} · حدّد المواد المنجزة وأضف المتاح مباشرة إلى جدولك
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {completedCodes.size > 0 && !confirmingReset && (
              <button
                type="button"
                onClick={() => setConfirmingReset(true)}
                className="hidden sm:inline-flex h-8 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-300 items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>تصفير الإنجاز</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="إغلاق الخطة الدراسية"
              className="p-2 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {confirmingReset && (
          <div className="px-4 sm:px-6 py-2.5 bg-rose-50 dark:bg-rose-950/40 border-b border-rose-200 dark:border-rose-900/60 flex flex-wrap items-center justify-between gap-2 text-xs shrink-0">
            <span className="font-semibold text-rose-800 dark:text-rose-200">
              هل تريد مسح جميع المواد المحددة كمكتملة ({completedCodes.size} مادة)؟
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onResetCompleted();
                  setConfirmingReset(false);
                }}
                className="h-7 px-3 rounded-md bg-rose-600 hover:bg-rose-700 text-white font-bold cursor-pointer"
              >
                نعم، تصفير
              </button>
              <button
                type="button"
                onClick={() => setConfirmingReset(false)}
                className="h-7 px-3 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 font-semibold cursor-pointer"
              >
                إلغاء
              </button>
            </div>
          </div>
        )}

        {/* Progress Strip */}
        <div className="px-4 sm:px-5 py-2 border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/50 space-y-2 shrink-0">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-1.5 tabular-nums">
            <div className="rounded-md border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 px-2.5 py-1.5 flex items-baseline justify-between gap-2">
              <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 truncate">
                الإنجاز الكلي
              </span>
              <span className="text-xs font-extrabold text-teal-800 dark:text-teal-300 whitespace-nowrap">
                {progress.totalDoneHours}/{SHARIA_STUDY_PLAN_1447.totalHours} س ({progress.pct}%)
              </span>
            </div>
            <div className="rounded-md border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 px-2.5 py-1.5 flex items-baseline justify-between gap-2">
              <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 truncate">
                الإجبارية
              </span>
              <span className="text-xs font-extrabold text-slate-900 dark:text-white whitespace-nowrap">
                {progress.coreDoneHours}/{SHARIA_STUDY_PLAN_1447.coreHours} س
              </span>
            </div>
            <div className="rounded-md border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 px-2.5 py-1.5 flex items-baseline justify-between gap-2">
              <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 truncate">
                الاختياري
              </span>
              <span className="text-xs font-extrabold text-slate-900 dark:text-white whitespace-nowrap">
                {progress.electiveDoneHours}/{SHARIA_STUDY_PLAN_1447.electiveRequiredHours} س
              </span>
            </div>
            <div className="rounded-md border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 px-2.5 py-1.5 flex items-baseline justify-between gap-2">
              <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 truncate">
                متاحة ({campus === 'male' ? 'طلاب' : 'طالبات'})
              </span>
              <span className="text-xs font-extrabold text-emerald-700 dark:text-emerald-400 whitespace-nowrap">
                {progress.readyCount} مقرر
              </span>
            </div>
          </div>

          <div className="h-1.5 rounded-full bg-slate-200/80 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-teal-700 dark:bg-teal-500 transition-[width] duration-300"
              style={{ width: `${progress.pct}%` }}
            />
          </div>

          {/* Search, Campus & Tabs */}
          <div className="flex flex-col md:flex-row md:items-center gap-2">
            <div className="flex items-center gap-1.5">
              <div
                role="group"
                aria-label="اختيار الفرع"
                className="h-8 p-0.5 rounded-lg bg-slate-200/80 dark:bg-slate-800 inline-flex items-center shrink-0"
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
                    className={`h-7 px-2.5 rounded-md text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                      campus === opt.id
                        ? 'bg-teal-700 text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <div className="relative flex-1 md:w-60">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="ابحث برمز أو اسم المقرر..."
                  className="w-full h-8 pr-8 pl-7 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/30"
                />
                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch('')}
                    aria-label="مسح البحث"
                    className="absolute left-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            <div className="flex items-center gap-1 p-0.5 rounded-lg bg-slate-200/70 dark:bg-slate-800/80 overflow-x-auto max-w-full">
              {(
                [
                  { id: 'all', label: 'الكل' },
                  { id: 'levels', label: 'الفصول 1–8' },
                  { id: 'electives', label: 'المتطلبات والاختياري' },
                  { id: 'ready', label: 'المتاحة الآن' },
                  { id: 'remaining', label: 'المتبقية' },
                ] as { id: PlanViewTab; label: string }[]
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setViewTab(t.id)}
                  className={`h-7 px-2.5 rounded-md text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    viewTab === t.id
                      ? 'bg-white dark:bg-slate-900 text-teal-800 dark:text-teal-300 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-4 sm:px-5 py-3 space-y-4">
          {showLevels &&
            SHARIA_STUDY_PLAN_1447.levels.map((lvl) => {
              const visibleCourses = lvl.courses.filter((c) => matchesFilter(c, false));
              if (visibleCourses.length === 0) return null;
              const doneHours = lvl.courses.reduce(
                (sum, c) => sum + (completedCodes.has(c.code) ? c.hours : 0),
                0
              );
              const doneCount = lvl.courses.filter((c) => completedCodes.has(c.code)).length;
              return (
                <section key={lvl.level} className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-slate-200 dark:border-slate-800">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-md bg-teal-700 text-white text-[11px] font-extrabold flex items-center justify-center tabular-nums">
                        {lvl.level}
                      </span>
                      <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                        {lvl.label}
                      </h3>
                    </div>
                    <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
                      {lvl.hours > 0
                        ? `منجز ${doneHours} / ${lvl.hours} س`
                        : `${doneCount} / ${lvl.courses.length} مكتمل`}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-1.5">
                    {visibleCourses.map((c) => renderCourseCard(c, false))}
                  </div>
                </section>
              );
            })}

          {showElectives && (
            <div className="space-y-4">
              {SHARIA_STUDY_PLAN_1447.electiveGroups.map((grp) => {
                const st = progress.groupStats.get(grp.id) ?? {
                  rawHours: 0,
                  cappedHours: 0,
                  doneCount: 0,
                };
                const isGroupDone = st.cappedHours >= grp.requiredHours;
                const visibleCourses = grp.courses.filter((c) =>
                  matchesFilter(c, isGroupDone)
                );
                if (visibleCourses.length === 0) return null;

                return (
                  <section key={grp.id} className="space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-1.5 border-b border-slate-200 dark:border-slate-800">
                      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 min-w-0">
                        <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                          {grp.title}
                        </h3>
                        {(grp.cohortNote || grp.requiredCountNote) && (
                          <p className="text-[10px] text-slate-500 dark:text-slate-400">
                            {grp.cohortNote || grp.requiredCountNote}
                          </p>
                        )}
                      </div>
                      <span
                        className={`text-[11px] font-bold tabular-nums px-2 py-0.5 rounded-md ${
                          isGroupDone
                            ? 'bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-teal-300'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        مطلوب {grp.requiredHours} س · منجز {st.cappedHours} س
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-1.5">
                      {visibleCourses.map((c) => renderCourseCard(c, isGroupDone))}
                    </div>
                  </section>
                );
              })}
            </div>
          )}

          {/* Source & Prerequisites Note */}
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-2.5 flex items-start gap-2 text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
            <AlertCircle className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400 mt-0.5 shrink-0" />
            <div className="space-y-0.5">
              <p className="font-semibold text-slate-800 dark:text-slate-200">
                {SHARIA_STUDY_PLAN_1447.sourceLabel}
              </p>
              <p>{SHARIA_STUDY_PLAN_1447.prerequisitesNote}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
