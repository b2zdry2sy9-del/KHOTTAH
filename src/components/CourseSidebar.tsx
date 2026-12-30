import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  Pin,
  PinOff,
  EyeOff,
  Eye,
  Trash2,
  Plus,
  Lock,
  CalendarDays,
  User,
  UserX,
  UserCheck,
  X,
  Clock,
  Copy,
  Check,
} from 'lucide-react';
import type {
  BankCourse,
  BlockedTimeSlot,
  Course,
  CourseColor,
  DayCode,
  FinalExam,
  SortBy,
} from '../types/schedule';
import {
  COURSE_PALETTE,
  WEEK_DAYS,
  dayCodeFromDate,
  dayLabel,
  formatCompactMeetings,
  formatHijriDate,
  formatMinutes,
  formatReadableDate,
  getCourseKey,
  getCourseSeatSummary,
  instructorMatches,
  isSectionExcludedByInstructor,
  parseSeatInfo,
  resolveColorClasses,
} from '../utils/scheduleEngine';
import {
  buildLiveInstructorContext,
  predictSectionInstructors,
} from '../utils/instructorPrediction';
import { PredictedInstructorBadge } from './PredictedInstructorBadge';
import { BlockedTimesPanel } from './BlockedTimesPanel';
import { findPlanMetaForBankCourse } from '../data/shariaStudyPlan';

interface CourseSidebarProps {
  courseBank: BankCourse[];
  courses: Course[];
  offDays: DayCode[];
  minTime: string;
  maxTime: string;
  sortBy: SortBy;
  excludeClosed: boolean;
  preventSameDayExams: boolean;
  mergeIdenticalSections: boolean;
  onToggleCourseEnabled: (code: string) => void;
  onRemoveCourse: (code: string) => void;
  onTogglePinCrn: (courseCode: string, crn: string) => void;
  onToggleExcludeCrn: (courseCode: string, crn: string) => void;
  onToggleOffDay: (day: DayCode) => void;
  onChangeMinTime: (val: string) => void;
  onChangeMaxTime: (val: string) => void;
  onChangeSortBy: (val: SortBy) => void;
  onToggleExcludeClosed: () => void;
  onTogglePreventSameDayExams: () => void;
  onToggleMergeIdenticalSections: () => void;
  onOpenBannerImport: () => void;
  onOpenCatalog: () => void;
  onUpdateSectionFinal: (
    courseCode: string,
    crn: string,
    finalExam: FinalExam | null
  ) => void;
  onSetPreferredInstructor?: (
    courseKey: string,
    instructor: string | null
  ) => void;
  onChangeCourseColor?: (courseKey: string, color: CourseColor) => void;
  blockedTimes?: BlockedTimeSlot[];
  onAddBlockedTime?: (slot: Omit<BlockedTimeSlot, 'id'>) => void;
  onToggleBlockedTime?: (id: string) => void;
  onRemoveBlockedTime?: (id: string) => void;
  excludedInstructors?: string[];
  onToggleExcludeInstructor?: (instructorName: string) => void;
  onOpenInstructors?: () => void;
  onOpenStudyPlan?: () => void;
  isOwnerMode?: boolean;
}

const TIME_OPTIONS = Array.from({ length: 17 }, (_, idx) => {
  const min = 420 + idx * 60; // 07:00 to 23:00
  return { value: String(min), label: formatMinutes(min) };
});

export const CourseSidebar: React.FC<CourseSidebarProps> = ({
  courseBank,
  courses,
  offDays,
  minTime,
  maxTime,
  sortBy,
  excludeClosed,
  preventSameDayExams,
  mergeIdenticalSections,
  onToggleCourseEnabled,
  onRemoveCourse,
  onTogglePinCrn,
  onToggleExcludeCrn,
  onToggleOffDay,
  onChangeMinTime,
  onChangeMaxTime,
  onChangeSortBy,
  onToggleExcludeClosed,
  onTogglePreventSameDayExams,
  onToggleMergeIdenticalSections,
  onOpenBannerImport: _onOpenBannerImport,
  onOpenCatalog,
  onUpdateSectionFinal,
  onSetPreferredInstructor,
  onChangeCourseColor,
  blockedTimes = [],
  onAddBlockedTime,
  onToggleBlockedTime,
  onRemoveBlockedTime,
  excludedInstructors = [],
  onToggleExcludeInstructor,
  onOpenInstructors: _onOpenInstructors,
  onOpenStudyPlan: _onOpenStudyPlan,
  isOwnerMode = false,
}) => {
  const [constraintsOpen, setConstraintsOpen] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );
  const [selectedCourseKey, setSelectedCourseKey] = useState<string | null>(
    null
  );
  const [onlyOpenByCourse, setOnlyOpenByCourse] = useState<
    Record<string, boolean>
  >({});
  const [onlyAssignedByCourse, setOnlyAssignedByCourse] = useState<
    Record<string, boolean>
  >({});
  const [editingFinalKey, setEditingFinalKey] = useState<string | null>(null);
  const [draftDate, setDraftDate] = useState('');
  const [draftDay, setDraftDay] = useState('U');
  const [copiedSectionCrn, setCopiedSectionCrn] = useState<string | null>(null);

  const handleCopySectionCrn = async (crn: string) => {
    try {
      await navigator.clipboard.writeText(crn);
      setCopiedSectionCrn(crn);
      setTimeout(() => {
        setCopiedSectionCrn((prev) => (prev === crn ? null : prev));
      }, 1500);
    } catch {
      // ignore clipboard errors gracefully
    }
  };

  const liveInstructorCtx = React.useMemo(
    () => buildLiveInstructorContext(courseBank),
    [courseBank]
  );

  const selectedCourse = selectedCourseKey
    ? courses.find((c) => getCourseKey(c) === selectedCourseKey) ?? null
    : null;

  React.useEffect(() => {
    if (selectedCourseKey && !selectedCourse) {
      setSelectedCourseKey(null);
      setEditingFinalKey(null);
    }
  }, [selectedCourseKey, selectedCourse]);

  const constraintsSummary = React.useMemo(() => {
    const parts: string[] = [];
    if (offDays.length > 0) {
      parts.push(`أوف: ${offDays.map((d) => dayLabel(d)).join('، ')}`);
    }
    parts.push(`${formatMinutes(Number(minTime))}–${formatMinutes(Number(maxTime))}`);
    const activeBlocked = blockedTimes.filter((b) => b.enabled !== false).length;
    if (activeBlocked > 0) {
      parts.push(`${activeBlocked} وقت محجوب`);
    }
    if (excludedInstructors.length > 0) {
      parts.push(`${excludedInstructors.length} محاضر مستبعد`);
    }
    if (excludeClosed) parts.push('بدون مغلقة');
    return parts.join(' · ');
  }, [offDays, minTime, maxTime, blockedTimes, excludedInstructors, excludeClosed]);

  return (
    <aside className="no-print order-2 lg:order-1 w-full lg:w-[400px] xl:w-[430px] shrink-0 flex flex-col gap-4">
      {/* Constraints & Preferences Card (placed below Courses in student flow) */}
      <div
        id="constraints-sidebar-card"
        className="order-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-4 scroll-mt-20"
      >
        <button
          type="button"
          onClick={() => setConstraintsOpen((v) => !v)}
          aria-expanded={constraintsOpen}
          className="w-full flex items-center justify-between gap-2 text-right cursor-pointer group"
        >
          <div className="min-w-0 space-y-0.5">
            <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100 group-hover:text-teal-700 dark:group-hover:text-teal-400 transition-colors">
              القيود والتفضيلات
            </h2>
            {!constraintsOpen && (
              <p className="text-[11.5px] text-slate-500 dark:text-slate-400 truncate tabular-nums">
                {constraintsSummary}
              </p>
            )}
          </div>
          <span className="text-xs font-semibold text-teal-700 dark:text-teal-400 inline-flex items-center gap-1 shrink-0 whitespace-nowrap">
            <span>{constraintsOpen ? 'طي' : 'تعديل'}</span>
            {constraintsOpen ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
          </span>
        </button>

        <div className={`${constraintsOpen ? 'block' : 'hidden'} space-y-4`}>

        {/* Off days */}
        <div className="space-y-2">
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400">
            أيام الإجازة (أوف)
          </label>
          <div className="grid grid-cols-5 gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800/80">
            {WEEK_DAYS.map((day) => {
              const active = offDays.includes(day.code);
              return (
                <button
                  key={day.code}
                  type="button"
                  onClick={() => onToggleOffDay(day.code)}
                  className={`py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-teal-700 text-white shadow-xs'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-white/70 dark:hover:bg-slate-700/60'
                  }`}
                >
                  {day.short}
                </button>
              );
            })}
          </div>
        </div>

        {/* Time window */}
        <div className="grid grid-cols-2 gap-2.5">
          <div className="space-y-1">
            <label
              htmlFor="min-time-select"
              className="block text-xs font-semibold text-slate-600 dark:text-slate-400"
            >
              بداية الدوام من
            </label>
            <select
              id="min-time-select"
              value={minTime}
              onChange={(e) => onChangeMinTime(e.target.value)}
              className="w-full h-10 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-medium text-slate-900 dark:text-slate-100 tabular-nums focus:outline-none focus:ring-2 focus:ring-teal-500/30"
            >
              {TIME_OPTIONS.slice(0, -1).map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1">
            <label
              htmlFor="max-time-select"
              className="block text-xs font-semibold text-slate-600 dark:text-slate-400"
            >
              نهاية الدوام حتى
            </label>
            <select
              id="max-time-select"
              value={maxTime}
              onChange={(e) => onChangeMaxTime(e.target.value)}
              className="w-full h-10 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-medium text-slate-900 dark:text-slate-100 tabular-nums focus:outline-none focus:ring-2 focus:ring-teal-500/30"
            >
              {TIME_OPTIONS.slice(1).map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Sort By */}
        <div className="space-y-1">
          <label
            htmlFor="sort-by-select"
            className="block text-xs font-semibold text-slate-600 dark:text-slate-400"
          >
            ترتيب الجداول حسب
          </label>
          <select
            id="sort-by-select"
            value={sortBy}
            onChange={(e) => onChangeSortBy(e.target.value as SortBy)}
            className="w-full h-10 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-medium text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500/30"
          >
            <option value="early">انتهاء مبكر (أبكر وقت خروج)</option>
            <option value="late">بداية متأخرة (أبعد وقت صباحي)</option>
            <option value="compact">أقل فراغات بين المحاضرات</option>
            <option value="days">أقل عدد أيام دوام</option>
          </select>
        </div>

        {/* Toggles */}
        <div className="space-y-2.5 pt-1 border-t border-slate-100 dark:border-slate-800">
          <label className="flex items-center justify-between gap-2 cursor-pointer text-xs text-slate-700 dark:text-slate-300">
            <span>استبعاد الشعب المغلقة</span>
            <input
              type="checkbox"
              checked={excludeClosed}
              onChange={onToggleExcludeClosed}
              className="w-4 h-4 accent-teal-700 rounded cursor-pointer"
            />
          </label>
          <label className="flex items-center justify-between gap-2 cursor-pointer text-xs text-slate-700 dark:text-slate-300">
            <span>منع اختبارين نهائيين في نفس اليوم</span>
            <input
              type="checkbox"
              checked={preventSameDayExams}
              onChange={onTogglePreventSameDayExams}
              className="w-4 h-4 accent-teal-700 rounded shrink-0 cursor-pointer"
            />
          </label>
          <label className="flex items-center justify-between gap-2 cursor-pointer text-xs text-slate-700 dark:text-slate-300 leading-snug">
            <span>دمج الشعب المتطابقة في الوقت (عدم تكرار نفس الجدول)</span>
            <input
              type="checkbox"
              checked={mergeIdenticalSections}
              onChange={onToggleMergeIdenticalSections}
              className="w-4 h-4 accent-teal-700 rounded shrink-0 cursor-pointer"
            />
          </label>
        </div>

        {onAddBlockedTime && onToggleBlockedTime && onRemoveBlockedTime && (
          <BlockedTimesPanel
            blockedTimes={blockedTimes}
            onAddBlockedTime={onAddBlockedTime}
            onToggleBlockedTime={onToggleBlockedTime}
            onRemoveBlockedTime={onRemoveBlockedTime}
          />
        )}

        {excludedInstructors.length > 0 && onToggleExcludeInstructor && (
          <div className="space-y-2 pt-3 border-t border-slate-100 dark:border-slate-800">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                المحاضرون المستبعدون ({excludedInstructors.length})
              </span>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {excludedInstructors.map((inst) => (
                <div
                  key={inst}
                  className="py-1.5 flex items-center justify-between gap-2 text-xs"
                >
                  <span className="flex items-center gap-1.5 min-w-0 text-rose-700 dark:text-rose-300 font-medium">
                    <UserX className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{inst}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => onToggleExcludeInstructor(inst)}
                    aria-label={`إلغاء استبعاد ${inst}`}
                    className="text-[11px] font-semibold text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white inline-flex items-center gap-0.5 whitespace-nowrap cursor-pointer shrink-0"
                  >
                    <span>إلغاء</span>
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
        </div>
      </div>

      {/* Courses List / Focused Single-Course Sections Card (primary first step) */}
      <div
        id="courses-sidebar-card"
        className="order-1 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden scroll-mt-20"
      >
        {selectedCourse ? (
          (() => {
            const cKey = getCourseKey(selectedCourse);
            const colors = resolveColorClasses(selectedCourse.color);
            const openCount = selectedCourse.sections.filter(
              (s) => !s.isClosed
            ).length;
            const courseInstructors = Array.from(
              new Set(
                selectedCourse.sections
                  .map((s) => s.instructor?.trim() || '')
                  .filter(Boolean)
              )
            );
            const onlyOpen = Boolean(onlyOpenByCourse[cKey]);
            const onlyAssigned = Boolean(onlyAssignedByCourse[cKey]);
            const unassignedCount = selectedCourse.sections.filter(
              (s) => !s.instructor?.trim()
            ).length;
            const originalIndexByCrn = new Map(
              selectedCourse.sections.map((s, i) => [s.crn, i])
            );
            const visibleSections = selectedCourse.sections.filter((s) => {
              if (onlyOpen && s.isClosed) return false;
              if (onlyAssigned && !s.instructor?.trim()) return false;
              return true;
            });

            return (
              <div>
                {/* Focused Single-Course Header */}
                <div className="p-3.5 bg-slate-50 dark:bg-slate-950/70 border-b border-slate-200 dark:border-slate-800 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedCourseKey(null);
                        setEditingFinalKey(null);
                      }}
                      className="h-8 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-bold text-slate-800 dark:text-slate-100 inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                      <span>العودة للمقررات</span>
                    </button>

                    <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer whitespace-nowrap">
                      <input
                        type="checkbox"
                        checked={selectedCourse.enabled}
                        onChange={() => onToggleCourseEnabled(cKey)}
                        className="w-4 h-4 accent-teal-700 rounded cursor-pointer"
                      />
                      <span>مفعّل</span>
                    </label>
                  </div>

                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0 space-y-0.5">
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          className={`w-2.5 h-2.5 rounded-sm shrink-0 ${colors.badge}`}
                          aria-hidden="true"
                        />
                        <h2 className="text-sm font-extrabold text-slate-900 dark:text-white truncate">
                          شعب: {selectedCourse.title}
                        </h2>
                      </div>
                      <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11.5px] text-slate-500 dark:text-slate-400 tabular-nums">
                        <span className="font-mono font-semibold text-slate-700 dark:text-slate-300">
                          {selectedCourse.code}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>
                          {openCount} مفتوحة من {selectedCourse.sections.length}{' '}
                          شعبة
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        onRemoveCourse(cKey);
                        setSelectedCourseKey(null);
                      }}
                      title="حذف المقرر من الجدول"
                      aria-label={`حذف ${selectedCourse.title}`}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 shrink-0 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {(courseInstructors.length > 1 ||
                    openCount < selectedCourse.sections.length ||
                    unassignedCount > 0 ||
                    selectedCourse.preferredInstructor) && (
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      {courseInstructors.length > 1 &&
                      onSetPreferredInstructor ? (
                        <select
                          value={selectedCourse.preferredInstructor || ''}
                          onChange={(e) =>
                            onSetPreferredInstructor(
                              cKey,
                              e.target.value || null
                            )
                          }
                          aria-label={`تصفية محاضر مقرر ${selectedCourse.title}`}
                          className="flex-1 min-w-0 h-8 px-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500/30"
                        >
                          <option value="">
                            جميع المحاضرين ({courseInstructors.length})
                          </option>
                          {courseInstructors.map((inst) => (
                            <option key={inst} value={inst}>
                              {inst}
                            </option>
                          ))}
                        </select>
                      ) : selectedCourse.preferredInstructor &&
                        onSetPreferredInstructor ? (
                        <button
                          type="button"
                          onClick={() => onSetPreferredInstructor(cKey, null)}
                          className="text-xs font-semibold text-teal-700 dark:text-teal-400 inline-flex items-center gap-1 cursor-pointer"
                        >
                          <span>
                            إلغاء حصر: {selectedCourse.preferredInstructor}
                          </span>
                          <X className="w-3.5 h-3.5" />
                        </button>
                      ) : (
                        <span className="text-[11px] text-slate-500 dark:text-slate-400">
                          عرض {visibleSections.length} شعبة
                        </span>
                      )}

                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        {openCount < selectedCourse.sections.length && (
                          <label className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-slate-700 dark:text-slate-300 whitespace-nowrap cursor-pointer">
                            <input
                              type="checkbox"
                              checked={onlyOpen}
                              onChange={(e) =>
                                setOnlyOpenByCourse((prev) => ({
                                  ...prev,
                                  [cKey]: e.target.checked,
                                }))
                              }
                              className="w-3.5 h-3.5 accent-teal-700 rounded cursor-pointer"
                            />
                            <span>المفتوحة فقط</span>
                          </label>
                        )}
                        {unassignedCount > 0 && unassignedCount < selectedCourse.sections.length && (
                          <label className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-slate-700 dark:text-slate-300 whitespace-nowrap cursor-pointer">
                            <input
                              type="checkbox"
                              checked={onlyAssigned}
                              onChange={(e) =>
                                setOnlyAssignedByCourse((prev) => ({
                                  ...prev,
                                  [cKey]: e.target.checked,
                                }))
                              }
                              className="w-3.5 h-3.5 accent-teal-700 rounded cursor-pointer"
                            />
                            <span>بمحاضر فقط</span>
                          </label>
                        )}
                      </div>
                    </div>
                  )}

                  {onChangeCourseColor && (
                    <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-200/70 dark:border-slate-800/80">
                      <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 shrink-0">
                        لون المقرر:
                      </span>
                      <div className="flex flex-wrap items-center gap-1">
                        {COURSE_PALETTE.map((swatch, sIdx) => {
                          const active = colors.bg === swatch.bg;
                          return (
                            <button
                              key={swatch.bg}
                              type="button"
                              onClick={() => onChangeCourseColor(cKey, swatch)}
                              aria-label={`اختيار لون ${sIdx + 1}`}
                              className={`w-4 h-4 rounded-sm ${swatch.badge} transition-transform cursor-pointer ${
                                active
                                  ? 'ring-2 ring-offset-1 ring-slate-900 dark:ring-white dark:ring-offset-slate-950 scale-110'
                                  : 'opacity-75 hover:opacity-100 hover:scale-105'
                              }`}
                            />
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                {/* Focused Sections List — Distinct Spaced Cards */}
                <div className="max-h-[62vh] overflow-y-auto p-3 space-y-3 bg-slate-200/60 dark:bg-slate-950/90">
                  {visibleSections.length === 0 ? (
                    <div className="py-10 text-center text-xs text-slate-500 dark:text-slate-400">
                      لا توجد شعب مطابقة للخيارات المحددة حالياً.
                    </div>
                  ) : (
                    visibleSections.map((sec, secIdx) => {
                      const isPinned = selectedCourse.pinnedCrn === sec.crn;
                      const isExcluded = selectedCourse.excludedCrns.includes(
                        sec.crn
                      );
                      const isExcludedByInstructor =
                        isSectionExcludedByInstructor(
                          sec.instructor,
                          excludedInstructors
                        );
                      const isPreferredInst = Boolean(
                        selectedCourse.preferredInstructor &&
                          sec.instructor?.trim() &&
                          instructorMatches(
                            sec.instructor,
                            selectedCourse.preferredInstructor
                          )
                      );
                      const mismatchInstructor = Boolean(
                        selectedCourse.preferredInstructor &&
                          !instructorMatches(
                            sec.instructor,
                            selectedCourse.preferredInstructor
                          )
                      );
                      const seat = parseSeatInfo(sec.status, sec.isClosed);
                      const firstFinal = sec.finals[0];
                      const hijriDate = firstFinal?.date
                        ? formatHijriDate(firstFinal.date)
                        : '';

                      const cardTone = isPinned
                        ? 'border-amber-400 dark:border-amber-500 bg-amber-50/85 dark:bg-amber-950/35 shadow-xs'
                        : isExcluded || isExcludedByInstructor
                        ? 'border-dashed border-rose-300 dark:border-rose-800 bg-rose-50/30 dark:bg-rose-950/15 opacity-70'
                        : mismatchInstructor
                        ? 'border-slate-300/80 dark:border-slate-800 bg-white/60 dark:bg-slate-900/50 opacity-55'
                        : sec.isClosed
                        ? 'border-rose-300/85 dark:border-rose-800/75 bg-rose-50/55 dark:bg-rose-950/25'
                        : 'border-teal-200/95 dark:border-teal-800/80 bg-teal-50/35 dark:bg-[#0D1A1E] hover:border-teal-400 dark:hover:border-teal-500 shadow-2xs';

                      const dividerTone = isPinned
                        ? 'border-amber-200/80 dark:border-amber-800/60'
                        : sec.isClosed
                        ? 'border-rose-200/70 dark:border-rose-900/60'
                        : 'border-teal-100 dark:border-teal-900/70';

                      return (
                        <div
                          key={sec.crn}
                          className={`rounded-xl border p-4 text-sm space-y-3 transition-colors ${cardTone}`}
                        >
                          {/* Card Header: Section number + CRN copy + Seat status + Actions */}
                          <div className={`flex items-start justify-between gap-2 pb-3 border-b ${dividerTone}`}>
                            <div className="space-y-1.5 min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className={`text-xs font-bold tabular-nums ${
                                  isPinned
                                    ? 'text-amber-700 dark:text-amber-300'
                                    : sec.isClosed
                                    ? 'text-rose-600 dark:text-rose-400'
                                    : 'text-teal-700 dark:text-teal-400'
                                }`}>
                                  #{secIdx + 1}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => void handleCopySectionCrn(sec.crn)}
                                  title="نسخ الرقم المرجعي للشعبة"
                                  className="inline-flex items-center gap-1.5 font-mono tabular-nums font-extrabold text-[15px] text-slate-900 dark:text-white hover:text-teal-700 dark:hover:text-teal-300 transition-colors cursor-pointer"
                                >
                                  <span>{sec.crn}</span>
                                  {copiedSectionCrn === sec.crn ? (
                                    <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                                  ) : (
                                    <Copy className="w-3.5 h-3.5 text-slate-400" />
                                  )}
                                </button>
                                {sec.section?.trim() && (
                                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
                                    · شعبة {sec.section.trim()}
                                  </span>
                                )}
                              </div>

                              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-semibold tabular-nums">
                                {sec.isClosed ? (
                                  <span className="inline-flex items-center gap-1 text-rose-600 dark:text-rose-400">
                                    <Lock className="w-3.5 h-3.5" />
                                    <span>مغلقة</span>
                                  </span>
                                ) : seat ? (
                                  <span
                                    className={
                                      seat.remaining <= 5
                                        ? 'text-amber-600 dark:text-amber-400'
                                        : 'text-emerald-700 dark:text-emerald-400'
                                    }
                                  >
                                    متاح {seat.remaining} من {seat.capacity} مقعد
                                  </span>
                                ) : (
                                  <span className="text-emerald-700 dark:text-emerald-400">
                                    مفتوحة
                                  </span>
                                )}
                                {isPinned && (
                                  <span className="text-amber-700 dark:text-amber-300 font-bold">
                                    · مثبتة
                                  </span>
                                )}
                                {isExcluded && (
                                  <span className="text-rose-600 dark:text-rose-400 font-bold">
                                    · مستبعدة
                                  </span>
                                )}
                                {!isExcluded && isExcludedByInstructor && (
                                  <span className="text-rose-600 dark:text-rose-400 font-bold">
                                    · محاضر مستبعد
                                  </span>
                                )}
                              </div>
                            </div>

                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                type="button"
                                onClick={() => onTogglePinCrn(cKey, sec.crn)}
                                title={
                                  isPinned
                                    ? 'إلغاء تثبيت الشعبة'
                                    : 'تثبيت هذه الشعبة'
                                }
                                className={`h-9 px-2.5 rounded-lg border text-xs font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer ${
                                  isPinned
                                    ? 'border-amber-500 bg-amber-500 text-white hover:bg-amber-600'
                                    : 'border-teal-200 dark:border-teal-800 bg-white dark:bg-slate-900 text-teal-800 dark:text-teal-200 hover:border-teal-500 hover:bg-teal-50 dark:hover:bg-teal-950/60'
                                }`}
                              >
                                {isPinned ? (
                                  <>
                                    <PinOff className="w-3.5 h-3.5" />
                                    <span>إلغاء</span>
                                  </>
                                ) : (
                                  <>
                                    <Pin className="w-3.5 h-3.5" />
                                    <span>تثبيت</span>
                                  </>
                                )}
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  onToggleExcludeCrn(cKey, sec.crn)
                                }
                                title={
                                  isExcluded
                                    ? 'إلغاء الاستبعاد'
                                    : 'استبعاد الشعبة'
                                }
                                className={`h-9 w-9 rounded-lg border inline-flex items-center justify-center transition-colors cursor-pointer ${
                                  isExcluded
                                    ? 'border-rose-300 dark:border-rose-700 bg-rose-100 dark:bg-rose-900/60 text-rose-700 dark:text-rose-300'
                                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:border-rose-300 hover:text-rose-600 dark:hover:text-rose-400'
                                }`}
                              >
                                {isExcluded ? (
                                  <Eye className="w-4 h-4" />
                                ) : (
                                  <EyeOff className="w-4 h-4" />
                                )}
                              </button>
                            </div>
                          </div>

                          {/* Card Body: Structured Clear Detail Rows */}
                          <div className="space-y-2.5">
                            <div className="space-y-2">
                              <div className="flex items-start justify-between gap-2">
                                <div className="flex items-start gap-2.5 text-sm font-bold text-slate-900 dark:text-slate-100 leading-snug min-w-0">
                                  <User className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0 mt-0.5" />
                                  <span className="min-w-0 break-words">
                                    {sec.instructor?.trim() || 'المحاضر غير محدد'}
                                  </span>
                                </div>
                                {sec.instructor?.trim() &&
                                  (onSetPreferredInstructor ||
                                    onToggleExcludeInstructor) && (
                                    <div className="flex items-center gap-1 shrink-0">
                                      {onSetPreferredInstructor && (
                                        <button
                                          type="button"
                                          onClick={() =>
                                            onSetPreferredInstructor(
                                              cKey,
                                              isPreferredInst
                                                ? null
                                                : sec.instructor.trim()
                                            )
                                          }
                                          title={
                                            isPreferredInst
                                              ? 'إلغاء تفضيل هذا المحاضر'
                                              : 'حصر المقرر بهذا المحاضر'
                                          }
                                          className={`h-7 px-2 rounded-md border text-[11px] font-semibold inline-flex items-center gap-1 whitespace-nowrap transition-colors cursor-pointer ${
                                            isPreferredInst
                                              ? 'border-teal-600 bg-teal-700 text-white hover:bg-teal-800'
                                              : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:border-teal-400 hover:text-teal-700 dark:hover:text-teal-300'
                                          }`}
                                        >
                                          <UserCheck className="w-3 h-3" />
                                          <span>
                                            {isPreferredInst ? 'مفضّل' : 'تفضيل'}
                                          </span>
                                        </button>
                                      )}
                                      {onToggleExcludeInstructor && (
                                        <button
                                          type="button"
                                          onClick={() =>
                                            onToggleExcludeInstructor(
                                              sec.instructor.trim()
                                            )
                                          }
                                          title={
                                            isExcludedByInstructor
                                              ? 'إلغاء استبعاد هذا المحاضر'
                                              : 'استبعاد هذا المحاضر من الجداول'
                                          }
                                          className={`h-7 px-2 rounded-md border text-[11px] font-semibold inline-flex items-center gap-1 whitespace-nowrap transition-colors cursor-pointer ${
                                            isExcludedByInstructor
                                              ? 'border-rose-400 dark:border-rose-700 bg-rose-100 dark:bg-rose-900/60 text-rose-700 dark:text-rose-200'
                                              : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400 hover:border-rose-300 hover:text-rose-600 dark:hover:text-rose-400'
                                          }`}
                                        >
                                          <UserX className="w-3 h-3" />
                                          <span>
                                            {isExcludedByInstructor
                                              ? 'مستبعد'
                                              : 'استبعاد'}
                                          </span>
                                        </button>
                                      )}
                                    </div>
                                  )}
                              </div>
                              {!sec.instructor?.trim() && (() => {
                                const preds = predictSectionInstructors(
                                  selectedCourse.code,
                                  selectedCourse.title,
                                  sec,
                                  liveInstructorCtx,
                                  originalIndexByCrn.get(sec.crn),
                                  3
                                );
                                return preds.length > 0 ? (
                                  <PredictedInstructorBadge predictions={preds} />
                                ) : null;
                              })()}
                            </div>

                            <div className="flex items-start gap-2.5 text-[13.5px] font-medium text-slate-700 dark:text-slate-200 tabular-nums leading-relaxed">
                              <Clock className="w-4 h-4 text-slate-500 dark:text-slate-400 shrink-0 mt-1" />
                              <span>
                                {sec.meetings.length > 0
                                  ? formatCompactMeetings(sec.meetings)
                                  : 'بدون وقت محاضرة محدد'}
                              </span>
                            </div>

                            <div className="flex items-start justify-between gap-2 text-[13px] font-medium text-slate-700 dark:text-slate-300 tabular-nums">
                              <div className="flex items-start gap-2.5 min-w-0">
                                <CalendarDays className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                                <div className="space-y-0.5 min-w-0">
                                  <div>
                                    {firstFinal ? (
                                      <>
                                        {dayLabel(firstFinal.day)}
                                        {firstFinal.date
                                          ? ` · ${formatReadableDate(
                                              firstFinal.date
                                            )}`
                                          : ''}{' '}
                                        · {formatMinutes(firstFinal.startMin)}–
                                        {formatMinutes(firstFinal.endMin)}
                                      </>
                                    ) : (
                                      'الاختبار النهائي: غير محدد'
                                    )}
                                  </div>
                                  {hijriDate && (
                                    <div className="text-xs text-slate-500 dark:text-slate-400">
                                      {hijriDate}
                                    </div>
                                  )}
                                </div>
                              </div>

                              {isOwnerMode && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    const key = `${cKey}:${sec.crn}`;
                                    if (editingFinalKey === key) {
                                      setEditingFinalKey(null);
                                    } else {
                                      setEditingFinalKey(key);
                                      setDraftDate(sec.finals[0]?.date || '');
                                      setDraftDay(sec.finals[0]?.day || 'U');
                                    }
                                  }}
                                  className="inline-flex items-center gap-1 text-teal-700 dark:text-teal-400 hover:underline font-sans cursor-pointer shrink-0"
                                >
                                  <span>
                                    {sec.finals[0]?.date ? 'تعديل' : 'إضافة'}
                                  </span>
                                </button>
                              )}
                            </div>
                          </div>

                          {isOwnerMode &&
                            editingFinalKey === `${cKey}:${sec.crn}` && (
                            <div className="mt-1.5 p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 space-y-2">
                              <div className="grid grid-cols-2 gap-1.5">
                                <input
                                  type="date"
                                  value={draftDate}
                                  onChange={(e) => {
                                    const val = e.target.value;
                                    setDraftDate(val);
                                    const derived = dayCodeFromDate(val);
                                    if (derived) setDraftDay(derived);
                                  }}
                                  aria-label="تاريخ الاختبار النهائي"
                                  className="h-8 px-2 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[11px] font-mono tabular-nums text-slate-900 dark:text-slate-100"
                                />
                                <select
                                  value={draftDay}
                                  onChange={(e) => setDraftDay(e.target.value)}
                                  aria-label="يوم الاختبار النهائي"
                                  className="h-8 px-2 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[11px] text-slate-900 dark:text-slate-100"
                                >
                                  {WEEK_DAYS.map((d) => (
                                    <option key={d.code} value={d.code}>
                                      {d.label}
                                    </option>
                                  ))}
                                </select>
                              </div>
                              <div className="flex items-center justify-end gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => setEditingFinalKey(null)}
                                  className="px-2.5 py-1 rounded text-[11px] text-slate-500 hover:bg-slate-200/70 dark:hover:bg-slate-800 cursor-pointer"
                                >
                                  إلغاء
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    const existing = sec.finals[0];
                                    onUpdateSectionFinal(cKey, sec.crn, {
                                      day: draftDay,
                                      date: draftDate,
                                      startMin: existing?.startMin ?? 480,
                                      endMin: existing?.endMin ?? 600,
                                    });
                                    setEditingFinalKey(null);
                                  }}
                                  className="px-3 py-1 rounded bg-teal-700 hover:bg-teal-800 text-white text-[11px] font-semibold cursor-pointer"
                                >
                                  حفظ
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            );
          })()
        ) : (
          <div className="p-4 lg:p-4.5 space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              {(() => {
                const enabledCourses = courses.filter((c) => c.enabled);
                const planHours = enabledCourses.reduce((sum, c) => {
                  const meta = findPlanMetaForBankCourse(c);
                  return sum + (meta ? meta.course.hours : 0);
                }, 0);
                return (
                  <h2 className="text-sm lg:text-[15px] font-bold text-slate-900 dark:text-slate-100 tabular-nums">
                    المقررات ({enabledCourses.length} مفعّل
                    {planHours > 0 ? ` · ${planHours} س` : ''})
                  </h2>
                );
              })()}
              <div className="flex items-center justify-end gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={onOpenCatalog}
                  className="h-9 px-3 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>إضافة مقررات</span>
                </button>
              </div>
            </div>

            {courses.length === 0 ? (
              <div className="rounded-lg border border-dashed border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/40 px-3.5 py-6 text-center text-xs text-slate-500 dark:text-slate-400 leading-relaxed space-y-1">
                <p>لم تُضف أي مقررات بعد.</p>
                <p>
                  اضغط على{' '}
                  <button
                    type="button"
                    onClick={onOpenCatalog}
                    className="font-semibold text-teal-700 dark:text-teal-400 hover:underline cursor-pointer"
                  >
                    إضافة مقررات ({courseBank.length})
                  </button>{' '}
                  للبحث واختيار موادك.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-slate-200 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden">
                {courses.map((course) => {
                  const cKey = getCourseKey(course);
                  const colors = resolveColorClasses(course.color);
                  const openCount = course.sections.filter(
                    (s) => !s.isClosed
                  ).length;
                  const seatSummary = getCourseSeatSummary(course.sections);

                  return (
                    <div
                      key={cKey}
                      className={`p-3.5 lg:p-4 flex items-center justify-between gap-2.5 lg:gap-3 transition-colors ${
                        course.enabled
                          ? 'bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                          : 'bg-slate-50/60 dark:bg-slate-950/40 opacity-60'
                      }`}
                    >
                      <div className="flex items-start gap-2.5 lg:gap-3 min-w-0 flex-1">
                        <input
                          type="checkbox"
                          checked={course.enabled}
                          onChange={() => onToggleCourseEnabled(cKey)}
                          aria-label={`تفعيل ${course.title}`}
                          className="w-4 h-4 lg:w-[18px] lg:h-[18px] mt-0.5 lg:mt-1 accent-teal-700 rounded shrink-0 cursor-pointer"
                        />
                        <button
                          type="button"
                          onClick={() => setSelectedCourseKey(cKey)}
                          className="min-w-0 flex-1 text-right space-y-1.5 cursor-pointer group"
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <span
                              className={`w-2.5 h-2.5 lg:w-3 lg:h-3 rounded-sm shrink-0 ${colors.badge}`}
                              aria-hidden="true"
                            />
                            <span className="text-xs sm:text-sm lg:text-[15px] font-bold lg:font-extrabold text-slate-900 dark:text-slate-100 group-hover:text-teal-700 dark:group-hover:text-teal-400 truncate transition-colors leading-snug">
                              {course.title}
                            </span>
                          </div>
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] sm:text-xs lg:text-[13px] text-slate-500 dark:text-slate-400 tabular-nums">
                            <span className="font-mono font-semibold text-slate-700 dark:text-slate-300">
                              {course.code}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>
                              {openCount}/{course.sections.length} شعبة
                            </span>
                            {seatSummary.hasSeatData && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span
                                  className={
                                    seatSummary.remainingTotal === 0
                                      ? 'text-rose-600 dark:text-rose-400 font-semibold'
                                      : seatSummary.remainingTotal <= 10
                                      ? 'text-amber-600 dark:text-amber-400 font-semibold'
                                      : 'text-emerald-600 dark:text-emerald-400 font-semibold'
                                  }
                                >
                                  {seatSummary.remainingTotal} مقعد
                                </span>
                              </>
                            )}
                          </div>
                          {course.pinnedCrn && (
                            <div className="text-[11px] lg:text-xs text-teal-700 dark:text-teal-400 font-semibold tabular-nums">
                              مثبتة: شعبة {course.pinnedCrn}
                            </div>
                          )}
                          {course.preferredInstructor && (
                            <div className="flex items-center gap-1.5 text-[11px] lg:text-xs text-teal-700 dark:text-teal-300 font-semibold">
                              <User className="w-3.5 h-3.5 shrink-0" />
                              <span className="truncate">
                                {course.preferredInstructor}
                              </span>
                            </div>
                          )}
                        </button>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => setSelectedCourseKey(cKey)}
                          className="h-8 lg:h-9 px-2.5 lg:px-3 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-teal-500 dark:hover:border-teal-400 bg-slate-50 dark:bg-slate-950 text-[11px] lg:text-xs font-bold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
                        >
                          <span>الشعب</span>
                          <ChevronLeft className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemoveCourse(cKey)}
                          aria-label={`حذف ${course.title}`}
                          className="p-1.5 lg:p-2 rounded-lg text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </aside>
  );
};
