import React, { useMemo, useState } from 'react';
import {
  Copy,
  Check,
  Calendar,
  Clock,
  AlertTriangle,
  CalendarPlus,
  Ban,
  X,
  ArrowLeftRight,
  Pin,
  PinOff,
  EyeOff,
  Eye,
  User,
  UserCheck,
  Bell,
} from 'lucide-react';
import {
  CALENDAR_REMINDER_OPTIONS,
  downloadFinalsCalendarIcs,
  type CalendarReminderPreset,
} from '../utils/exportFinalsCalendar';
import type {
  BankCourse,
  BlockedTimeSlot,
  Course,
  GeneratedSchedule,
} from '../types/schedule';
import {
  WEEK_DAYS,
  dayLabel,
  formatCompactMeetings,
  formatDaysRemaining,
  formatHijriDate,
  formatMinutes,
  formatReadableDate,
  formatShortGregorianDate,
  getCompatibleAlternativeSections,
  getCourseKey,
  getDaysUntilExam,
  instructorMatches,
  parseSeatInfo,
  resolveColorClasses,
} from '../utils/scheduleEngine';
import {
  buildLiveInstructorContext,
  predictSectionInstructors,
} from '../utils/instructorPrediction';
import { PredictedInstructorBadge } from './PredictedInstructorBadge';

interface WeeklyTimetableProps {
  schedule: GeneratedSchedule;
  courses: Course[];
  courseBank?: BankCourse[];
  offDays: string[];
  blockedTimes?: BlockedTimeSlot[];
  constraints: {
    minTime: number;
    maxTime: number;
    excludeClosed: boolean;
    preventSameDayExams: boolean;
    excludedInstructors?: string[];
  };
  onBulkAssignFinalsWeek?: (sundayDateStr: string) => void;
  onQuickExcludeCrn?: (
    courseKey: string,
    crn: string,
    courseTitle: string
  ) => void;
  onSelectAlternativeSection?: (courseKey: string, targetCrn: string) => void;
  onTogglePinCrn?: (courseKey: string, crn: string) => void;
  onToggleCourseEnabled?: (courseKey: string) => void;
  onSetPreferredInstructor?: (
    courseKey: string,
    instructor: string | null
  ) => void;
  navigatorSlot?: React.ReactNode;
  mobileBottomNavSlot?: React.ReactNode;
}

const DAY_ORDER: Record<string, number> = {
  S: 0,
  U: 1,
  M: 2,
  T: 3,
  W: 4,
  R: 5,
};

function formatCompactHour(hour24: number): string {
  const period = hour24 >= 12 ? 'م' : 'ص';
  const h12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  return `${h12} ${period}`;
}

function formatShortTime(totalMin: number): string {
  const h24 = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${String(m).padStart(2, '0')}`;
}

function parseIsoDateMs(dateStr?: string): number | null {
  if (!dateStr) return null;
  const parts = dateStr.trim().split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => !Number.isFinite(n))) return null;
  const d = new Date(parts[0], parts[1] - 1, parts[2]);
  if (
    d.getFullYear() !== parts[0] ||
    d.getMonth() !== parts[1] - 1 ||
    d.getDate() !== parts[2]
  ) {
    return null;
  }
  return d.getTime();
}

export const WeeklyTimetable: React.FC<WeeklyTimetableProps> = ({
  schedule,
  courses,
  courseBank,
  offDays,
  blockedTimes = [],
  constraints,
  onBulkAssignFinalsWeek,
  onQuickExcludeCrn,
  onSelectAlternativeSection,
  onTogglePinCrn,
  onToggleCourseEnabled,
  onSetPreferredInstructor,
  navigatorSlot,
  mobileBottomNavSlot,
}) => {
  const [viewMode, setViewMode] = useState<'week' | 'finals'>('week');
  const [copiedCrn, setCopiedCrn] = useState<string | null>(null);
  const [finalsWeekStart, setFinalsWeekStart] = useState('');
  const [selectedCourseKey, setSelectedCourseKey] = useState<string | null>(
    null
  );
  const [inspectorMode, setInspectorMode] = useState<'modal' | 'preview'>(
    'modal'
  );
  const [isCalendarMenuOpen, setIsCalendarMenuOpen] = useState(false);
  const [calendarReminder, setCalendarReminder] =
    useState<CalendarReminderPreset>(() => {
      try {
        const saved = localStorage.getItem('khutta_calendar_reminder_v1');
        if (
          saved === 'day_and_hours' ||
          saved === 'day' ||
          saved === 'hours' ||
          saved === 'none'
        ) {
          return saved;
        }
      } catch {
        // ignore storage errors
      }
      return 'day_and_hours';
    });
  const [calendarExportNotice, setCalendarExportNotice] = useState<string | null>(
    null
  );
  const calendarMenuRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    try {
      localStorage.setItem('khutta_calendar_reminder_v1', calendarReminder);
    } catch {
      // ignore storage errors
    }
  }, [calendarReminder]);

  React.useEffect(() => {
    if (!isCalendarMenuOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (
        calendarMenuRef.current &&
        !calendarMenuRef.current.contains(e.target as Node)
      ) {
        setIsCalendarMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsCalendarMenuOpen(false);
    };
    window.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isCalendarMenuOpen]);

  const handleExportAllFinals = () => {
    const res = downloadFinalsCalendarIcs(
      sortedFinalItems,
      calendarReminder,
      'khutta-finals.ics'
    );
    setIsCalendarMenuOpen(false);
    if (res.count === 0) {
      setCalendarExportNotice('لا توجد اختبارات نهائية بتواريخ محددة لتصديرها.');
    } else if (res.skipped > 0) {
      setCalendarExportNotice(
        `تم تنزيل ${res.count} اختبارات للتقويم (${res.skipped} بدون تاريخ محدد).`
      );
    } else {
      setCalendarExportNotice(
        `تم تنزيل ملف التقويم (${res.count} اختبارات) — افتحه لإضافتها لتقويم جوالك.`
      );
    }
    setTimeout(() => setCalendarExportNotice(null), 5000);
  };

  // Close modal / preview on Escape
  React.useEffect(() => {
    if (!selectedCourseKey) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (inspectorMode === 'preview') {
          setInspectorMode('modal');
        } else {
          setSelectedCourseKey(null);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedCourseKey, inspectorMode]);

  // Quick lookup of pinned CRNs per courseKey for visual indicators
  const courseByKey = useMemo(() => {
    const map = new Map<string, Course>();
    for (const c of courses) {
      map.set(getCourseKey(c), c);
    }
    return map;
  }, [courses]);

  const liveInstructorCtx = useMemo(
    () => buildLiveInstructorContext(courseBank ?? courses),
    [courseBank, courses]
  );

  // Resolve currently selected schedule item dynamically so swapping updates in place
  const selectedItem = useMemo(() => {
    if (!selectedCourseKey) return null;
    return (
      schedule.items.find(
        (item) =>
          getCourseKey({ code: item.courseCode, title: item.courseTitle }) ===
          selectedCourseKey
      ) ?? null
    );
  }, [schedule.items, selectedCourseKey]);

  const selectedCourseObj = selectedCourseKey
    ? courseByKey.get(selectedCourseKey) ?? null
    : null;
  const isSelectedPinned = Boolean(
    selectedItem && selectedCourseObj?.pinnedCrn === selectedItem.section.crn
  );
  const selectedInstructorName = selectedItem?.section.instructor?.trim() || '';
  const isSelectedInstructorLocked = Boolean(
    selectedInstructorName &&
      selectedCourseObj?.preferredInstructor &&
      instructorMatches(
        selectedInstructorName,
        selectedCourseObj.preferredInstructor
      )
  );

  const compatibleAlternatives = useMemo(() => {
    if (!selectedItem) return [];
    const targetCourse = courses.find(
      (c) =>
        getCourseKey(c) ===
        getCourseKey({
          code: selectedItem.courseCode,
          title: selectedItem.courseTitle,
        })
    );
    if (!targetCourse) return [];
    return getCompatibleAlternativeSections(
      targetCourse,
      selectedItem.section.crn,
      schedule,
      {
        offDays,
        minTime: constraints.minTime,
        maxTime: constraints.maxTime,
        excludeClosed: constraints.excludeClosed,
        preventSameDayExams: constraints.preventSameDayExams,
        blockedTimes,
        excludedInstructors: constraints.excludedInstructors,
      }
    );
  }, [selectedItem, courses, schedule, offDays, constraints, blockedTimes]);

  const handleCopyCrn = async (crn: string) => {
    try {
      await navigator.clipboard.writeText(crn);
      setCopiedCrn(crn);
      setTimeout(() => setCopiedCrn(null), 1500);
    } catch {
      // ignore clipboard restrictions
    }
  };

  // Compute grid hours dynamically around classes, enabled blocked slots, and ghost preview alternatives
  const enabledBlockedTimes = useMemo(
    () => blockedTimes.filter((b) => b.enabled && b.endMin > b.startMin),
    [blockedTimes]
  );

  const ghostRange = useMemo(() => {
    let minStart = schedule.earliestStart;
    let maxEnd = schedule.latestEnd;
    for (const block of enabledBlockedTimes) {
      if (block.startMin < minStart) minStart = block.startMin;
      if (block.endMin > maxEnd) maxEnd = block.endMin;
    }
    if (inspectorMode === 'preview' && selectedItem) {
      for (const alt of compatibleAlternatives) {
        for (const m of alt.meetings) {
          if (m.startMin < minStart) minStart = m.startMin;
          if (m.endMin > maxEnd) maxEnd = m.endMin;
        }
      }
    }
    return { minStart, maxEnd };
  }, [
    inspectorMode,
    selectedItem,
    compatibleAlternatives,
    schedule,
    enabledBlockedTimes,
  ]);

  const startHour = Math.max(
    7,
    Math.min(8, Math.floor(ghostRange.minStart / 60))
  );
  const endHour = Math.min(
    23,
    Math.max(15, Math.ceil(ghostRange.maxEnd / 60))
  );
  const totalHours = Math.max(8, endHour - startHour);
  const gridStartMin = startHour * 60;
  const gridEndMin = endHour * 60;
  const pxPerHour = 76;
  const gridHeight = totalHours * pxPerHour;

  const hourMarks: number[] = [];
  for (let h = startHour; h <= endHour; h++) {
    hourMarks.push(h);
  }

  // Sort finals chronologically by date, then day order, then startMin
  const sortedFinalItems = [...schedule.items].sort((a, b) => {
    const fa = a.section.finals[0];
    const fb = b.section.finals[0];
    if (!fa && !fb) return 0;
    if (!fa) return 1;
    if (!fb) return -1;
    if (fa.date && fb.date && fa.date !== fb.date) {
      return fa.date.localeCompare(fb.date);
    }
    const dayDiff = (DAY_ORDER[fa.day] ?? 9) - (DAY_ORDER[fb.day] ?? 9);
    if (dayDiff !== 0) return dayDiff;
    return fa.startMin - fb.startMin;
  });

  // Detect same-day exams, consecutive-day exams, and nearest upcoming exam
  const examDateCounts = new Map<string, number>();
  for (const item of schedule.items) {
    const f = item.section.finals[0];
    if (!f) continue;
    const key = f.date?.trim()
      ? `date:${f.date.trim()}`
      : f.day
      ? `day:${f.day}`
      : '';
    if (key) examDateCounts.set(key, (examDateCounts.get(key) ?? 0) + 1);
  }
  const hasSameDayFinals = Array.from(examDateCounts.values()).some(
    (cnt) => cnt > 1
  );

  const consecutiveExamKeys = new Set<string>();
  const datedFinals = sortedFinalItems
    .map((item) => ({
      itemKey: getCourseKey({ code: item.courseCode, title: item.courseTitle }),
      ms: parseIsoDateMs(item.section.finals[0]?.date),
    }))
    .filter((x): x is { itemKey: string; ms: number } => x.ms !== null);

  for (let i = 0; i < datedFinals.length; i++) {
    for (let j = i + 1; j < datedFinals.length; j++) {
      const diffDays = Math.round(
        Math.abs(datedFinals[j].ms - datedFinals[i].ms) / (1000 * 60 * 60 * 24)
      );
      if (diffDays === 1) {
        consecutiveExamKeys.add(datedFinals[i].itemKey);
        consecutiveExamKeys.add(datedFinals[j].itemKey);
      }
    }
  }

  const upcomingExamsList = sortedFinalItems
    .map((item) => ({
      item,
      itemKey: getCourseKey({ code: item.courseCode, title: item.courseTitle }),
      days: getDaysUntilExam(item.section.finals[0]?.date),
    }))
    .filter(
      (x): x is { item: (typeof sortedFinalItems)[number]; itemKey: string; days: number } =>
        x.days !== null && x.days >= 0
    )
    .sort((a, b) => a.days - b.days);

  const nextExamEntry = upcomingExamsList[0] ?? null;

  const courseActionModal =
    selectedItem && inspectorMode === 'modal' ? (
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="course-action-modal-title"
        onClick={() => setSelectedCourseKey(null)}
        className="no-print fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-[2px] p-3 sm:p-4 flex items-center justify-center"
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-xl max-h-[88vh] overflow-y-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl"
        >
          {/* Modal Header */}
          <div className="px-4 sm:px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-start justify-between gap-3">
            <div className="space-y-1.5 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`w-3 h-3 rounded-sm shrink-0 ${
                    resolveColorClasses(selectedItem.color).badge
                  }`}
                  aria-hidden="true"
                />
                <h3
                  id="course-action-modal-title"
                  className="text-base font-extrabold text-slate-900 dark:text-slate-100"
                >
                  {selectedItem.courseTitle}
                </h3>
                {isSelectedPinned && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 dark:text-teal-400">
                    <Pin className="w-3.5 h-3.5" />
                    <span>مثبتة</span>
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-600 dark:text-slate-400 tabular-nums">
                <span className="font-mono font-semibold text-slate-700 dark:text-slate-300">
                  {selectedItem.courseCode}
                </span>
                <span aria-hidden="true">·</span>
                <span>شعبة {selectedItem.section.section || '-'}</span>
                {(() => {
                  const seat = parseSeatInfo(
                    selectedItem.section.status,
                    selectedItem.section.isClosed
                  );
                  if (seat) {
                    return (
                      <>
                        <span aria-hidden="true">·</span>
                        <span
                          className={`font-semibold ${
                            seat.remaining === 0
                              ? 'text-rose-600 dark:text-rose-400'
                              : seat.remaining <= 5
                              ? 'text-amber-600 dark:text-amber-400'
                              : 'text-emerald-600 dark:text-emerald-400'
                          }`}
                        >
                          {seat.remaining} / {seat.capacity} مقعد متاح
                        </span>
                      </>
                    );
                  }
                  return (
                    <>
                      <span aria-hidden="true">·</span>
                      <span
                        className={`font-semibold ${
                          selectedItem.section.isClosed
                            ? 'text-rose-600 dark:text-rose-400'
                            : 'text-emerald-600 dark:text-emerald-400'
                        }`}
                      >
                        {selectedItem.section.isClosed ? 'مغلقة' : 'مفتوحة'}
                      </span>
                    </>
                  );
                })()}
              </div>

              <div className="space-y-2 w-full">
                <div className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-900 dark:text-slate-100">
                  <User className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0" />
                  <span>
                    {selectedItem.section.instructor?.trim() ||
                      'المحاضر غير محدد'}
                  </span>
                </div>
                {!selectedItem.section.instructor?.trim() && (() => {
                  const origIdx = selectedCourseObj?.sections.findIndex(
                    (s) => s.crn === selectedItem.section.crn
                  );
                  const preds = predictSectionInstructors(
                    selectedItem.courseCode,
                    selectedItem.courseTitle,
                    selectedItem.section,
                    liveInstructorCtx,
                    origIdx !== undefined && origIdx >= 0 ? origIdx : undefined,
                    3
                  );
                  return preds.length > 0 ? (
                    <PredictedInstructorBadge predictions={preds} />
                  ) : null;
                })()}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSelectedCourseKey(null)}
              aria-label="إغلاق نافذة تفاصيل المقرر"
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 sm:p-5 space-y-4 text-xs">
            {/* Schedule Time, Final Exam & Primary CRN Card */}
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/80 p-3.5 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="space-y-1 tabular-nums">
                  <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                    {formatCompactMeetings(selectedItem.section.meetings)}
                  </div>
                  <div className="text-xs font-medium text-slate-600 dark:text-slate-300">
                    {selectedItem.section.finals[0] ? (
                      <span className="inline-flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span>
                          الاختبار النهائي:{' '}
                          <span className="font-semibold text-teal-700 dark:text-teal-300">
                            {dayLabel(selectedItem.section.finals[0].day)}
                            {selectedItem.section.finals[0].date
                              ? ` · ${formatReadableDate(
                                  selectedItem.section.finals[0].date
                                )}`
                              : ''}{' '}
                            ·{' '}
                            {formatMinutes(
                              selectedItem.section.finals[0].startMin
                            )}
                            –
                            {formatMinutes(
                              selectedItem.section.finals[0].endMin
                            )}
                          </span>
                        </span>
                        {selectedItem.section.finals[0].date && (
                          <button
                            type="button"
                            onClick={() => {
                              downloadFinalsCalendarIcs(
                                [selectedItem],
                                calendarReminder,
                                `khutta-final-${selectedItem.courseCode}.ics`
                              );
                            }}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md border border-teal-200 dark:border-teal-800 bg-teal-50 dark:bg-teal-950/50 hover:bg-teal-100 dark:hover:bg-teal-900/60 text-[11px] font-semibold text-teal-800 dark:text-teal-200 cursor-pointer"
                          >
                            <CalendarPlus className="w-3 h-3" />
                            <span>إضافة للتقويم</span>
                          </button>
                        )}
                      </span>
                    ) : (
                      'الاختبار النهائي: غير محدد'
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => void handleCopyCrn(selectedItem.section.crn)}
                  className="h-9 px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-teal-500 dark:hover:border-teal-500 text-xs font-mono font-bold text-teal-700 dark:text-teal-400 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedCrn === selectedItem.section.crn ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>تم النسخ ({selectedItem.section.crn})</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>نسخ {selectedItem.section.crn}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Same-time identical backup CRNs */}
              {selectedItem.altCrns && selectedItem.altCrns.length > 0 && (
                <div className="pt-2.5 border-t border-slate-200/80 dark:border-slate-800 space-y-1.5">
                  <div className="text-[11.5px] font-semibold text-slate-700 dark:text-slate-300">
                    أرقام مرجعية مطابقة تماماً في الوقت والاختبار (+
                    {selectedItem.altCrns.length}{' '}
                    {selectedItem.altCrns.length === 1 ? 'بديل' : 'بدائل'} للتسجيل
                    السريع):
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {selectedItem.altCrns.map((altCrn) => {
                      const sec = selectedCourseObj?.sections.find(
                        (s) => s.crn === altCrn
                      );
                      const seat = sec
                        ? parseSeatInfo(sec.status, sec.isClosed)
                        : null;
                      return (
                        <button
                          key={altCrn}
                          type="button"
                          onClick={() => void handleCopyCrn(altCrn)}
                          title={`نسخ الرقم المرجعي البديل ${altCrn}`}
                          className="min-h-8 px-2.5 py-1 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-teal-500 dark:hover:border-teal-500 text-xs font-mono tabular-nums inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <span className="font-bold text-teal-700 dark:text-teal-400">
                            {altCrn}
                          </span>
                          {sec?.instructor?.trim() && (
                            <span className="font-sans font-semibold text-slate-800 dark:text-slate-100 max-w-[210px] truncate">
                              · {sec.instructor.trim()}
                            </span>
                          )}
                          {seat && (
                            <span
                              className={`font-sans font-semibold ${
                                seat.remaining === 0
                                  ? 'text-rose-600 dark:text-rose-400'
                                  : seat.remaining <= 5
                                  ? 'text-amber-600 dark:text-amber-400'
                                  : 'text-emerald-600 dark:text-emerald-400'
                              }`}
                            >
                              · {seat.remaining}/{seat.capacity}
                            </span>
                          )}
                          {copiedCrn === altCrn ? (
                            <Check className="w-3 h-3 text-emerald-600" />
                          ) : (
                            <Copy className="w-3 h-3 opacity-50" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Quick Course Actions */}
            <div className="flex flex-wrap items-center gap-2">
              {onTogglePinCrn && (
                <button
                  type="button"
                  onClick={() =>
                    onTogglePinCrn(
                      getCourseKey({
                        code: selectedItem.courseCode,
                        title: selectedItem.courseTitle,
                      }),
                      selectedItem.section.crn
                    )
                  }
                  className={`h-9 px-3 rounded-lg border text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer ${
                    isSelectedPinned
                      ? 'border-teal-300 dark:border-teal-700 bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 hover:bg-teal-100/80 dark:hover:bg-teal-900/50'
                      : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200'
                  }`}
                >
                  {isSelectedPinned ? (
                    <>
                      <PinOff className="w-3.5 h-3.5" />
                      <span>إلغاء تثبيت الشعبة</span>
                    </>
                  ) : (
                    <>
                      <Pin className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400" />
                      <span>تثبيت الشعبة في كل الجداول</span>
                    </>
                  )}
                </button>
              )}

              {onQuickExcludeCrn && (
                <button
                  type="button"
                  onClick={() => {
                    onQuickExcludeCrn(
                      getCourseKey({
                        code: selectedItem.courseCode,
                        title: selectedItem.courseTitle,
                      }),
                      selectedItem.section.crn,
                      selectedItem.courseTitle
                    );
                    setSelectedCourseKey(null);
                  }}
                  className="h-9 px-3 rounded-lg border border-rose-200 dark:border-rose-800/70 bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-100 dark:hover:bg-rose-900/50 text-rose-700 dark:text-rose-300 text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                >
                  <Ban className="w-3.5 h-3.5" />
                  <span>امتلأت (بديل)</span>
                </button>
              )}

              {onSetPreferredInstructor && selectedInstructorName && (
                <button
                  type="button"
                  onClick={() =>
                    onSetPreferredInstructor(
                      getCourseKey({
                        code: selectedItem.courseCode,
                        title: selectedItem.courseTitle,
                      }),
                      isSelectedInstructorLocked ? null : selectedInstructorName
                    )
                  }
                  className={`h-9 px-3 rounded-lg border text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer ${
                    isSelectedInstructorLocked
                      ? 'border-teal-300 dark:border-teal-700 bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 hover:bg-teal-100/80 dark:hover:bg-teal-900/50'
                      : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200'
                  }`}
                >
                  <UserCheck className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400" />
                  <span>
                    {isSelectedInstructorLocked
                      ? 'إلغاء حصر المحاضر'
                      : 'حصر على هذا المحاضر'}
                  </span>
                </button>
              )}

              {onToggleCourseEnabled && (
                <button
                  type="button"
                  onClick={() => {
                    onToggleCourseEnabled(
                      getCourseKey({
                        code: selectedItem.courseCode,
                        title: selectedItem.courseTitle,
                      })
                    );
                    setSelectedCourseKey(null);
                  }}
                  className="h-9 px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                >
                  <EyeOff className="w-3.5 h-3.5" />
                  <span>إخفاء المادة مؤقتاً</span>
                </button>
              )}
            </div>

            {/* Compatible Alternative Sections List */}
            {onSelectAlternativeSection && (
              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 font-bold text-slate-900 dark:text-slate-100">
                    <ArrowLeftRight className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400" />
                    <span>
                      الشعب البديلة المتوافقة مع هذا الجدول (
                      {compatibleAlternatives.length})
                    </span>
                  </div>
                  {compatibleAlternatives.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setViewMode('week');
                        setInspectorMode('preview');
                      }}
                      className="h-8 px-2.5 rounded-lg bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800/80 hover:bg-teal-100 dark:hover:bg-teal-900/60 text-teal-700 dark:text-teal-300 text-[11.5px] font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>معاينة الأوقات على الجدول</span>
                    </button>
                  )}
                </div>

                {compatibleAlternatives.length === 0 ? (
                  <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 px-3 py-2.5 text-xs text-slate-500 dark:text-slate-400">
                    لا توجد شعب بديلة أخرى لهذا المقرر تتوافق مع أوقات بقية مواد
                    هذا الجدول والقيود الحالية.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-60 overflow-y-auto pl-0.5">
                    {compatibleAlternatives.map((alt) => {
                      const altSeat = parseSeatInfo(alt.status, alt.isClosed);
                      const altFinal = alt.finals[0];
                      return (
                        <button
                          key={alt.crn}
                          type="button"
                          onClick={() =>
                            onSelectAlternativeSection(
                              getCourseKey({
                                code: selectedItem.courseCode,
                                title: selectedItem.courseTitle,
                              }),
                              alt.crn
                            )
                          }
                          className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/60 hover:border-teal-500 dark:hover:border-teal-500 hover:bg-teal-50/40 dark:hover:bg-teal-950/30 p-3 text-right space-y-1.5 transition-colors cursor-pointer"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-1.5 tabular-nums">
                              <span className="font-mono font-bold text-teal-700 dark:text-teal-400">
                                {alt.crn}
                              </span>
                              {alt.isClosed ? (
                                <span className="text-[11px] font-semibold text-rose-600 dark:text-rose-400">
                                  · مغلقة
                                </span>
                              ) : altSeat ? (
                                <span
                                  className={`text-[11px] font-semibold ${
                                    altSeat.remaining <= 5
                                      ? 'text-amber-600 dark:text-amber-400'
                                      : 'text-emerald-600 dark:text-emerald-400'
                                  }`}
                                >
                                  · {altSeat.remaining}/{altSeat.capacity} مقعد
                                </span>
                              ) : null}
                            </div>
                            <span className="text-[11px] font-semibold text-teal-700 dark:text-teal-400">
                              تبديل
                            </span>
                          </div>

                          <div className="flex items-center gap-1.5 text-[13px] font-bold text-slate-900 dark:text-slate-100 leading-snug">
                            <User className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400 shrink-0" />
                            <span className="truncate">
                              {alt.instructor?.trim() || 'المحاضر غير محدد'}
                            </span>
                            {alt.section && (
                              <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 shrink-0">
                                · شعبة {alt.section}
                              </span>
                            )}
                          </div>
                          {!alt.instructor?.trim() && (() => {
                            const origIdx = selectedCourseObj?.sections.findIndex(
                              (s) => s.crn === alt.crn
                            );
                            const preds = predictSectionInstructors(
                              selectedItem.courseCode,
                              selectedItem.courseTitle,
                              alt,
                              liveInstructorCtx,
                              origIdx !== undefined && origIdx >= 0 ? origIdx : undefined,
                              3
                            );
                            return preds.length > 0 ? (
                              <PredictedInstructorBadge predictions={preds} compact nonInteractive />
                            ) : null;
                          })()}

                          <div className="text-xs font-semibold text-slate-800 dark:text-slate-100 tabular-nums leading-snug">
                            {formatCompactMeetings(alt.meetings)}
                          </div>

                          {altFinal && (
                            <div className="text-[11px] font-medium text-slate-600 dark:text-slate-300 tabular-nums">
                              فاينل: {dayLabel(altFinal.day)}
                              {altFinal.date
                                ? ` · ${formatReadableDate(altFinal.date)}`
                                : ''}{' '}
                              · {formatMinutes(altFinal.startMin)}–
                              {formatMinutes(altFinal.endMin)}
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    ) : null;

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
      {navigatorSlot}
      <div className="rounded-b-xl overflow-hidden">
      <div
        className={`flex flex-wrap items-center justify-between gap-2.5 px-3 sm:px-4 py-2.5 border-b border-slate-200 dark:border-slate-800 ${
          navigatorSlot ? '' : 'rounded-t-xl'
        }`}
      >
        <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800/80 overflow-x-auto max-w-full">
          <button
            type="button"
            onClick={() => setViewMode('week')}
            className={`px-2.5 sm:px-3 py-1.5 rounded-md text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer ${
              viewMode === 'week'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>الجدول الأسبوعي</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('finals')}
            className={`px-2.5 sm:px-3 py-1.5 rounded-md text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer ${
              viewMode === 'finals'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>الاختبارات النهائية</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 tabular-nums">
          <span>أيام الدوام: {schedule.daysUsed.length}</span>
          <span aria-hidden="true">·</span>
          <span>الفراغات: {schedule.totalGapMin} د</span>
          <span aria-hidden="true">·</span>
          <span>
            {formatMinutes(schedule.earliestStart)} –{' '}
            {formatMinutes(schedule.latestEnd)}
          </span>
        </div>
      </div>

      {viewMode === 'week' ? (
        <div>
          {inspectorMode === 'preview' && selectedItem && (
            <div className="no-print px-3 sm:px-4 py-2.5 border-b border-teal-200 dark:border-teal-800/70 bg-teal-50/75 dark:bg-teal-950/45 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2 min-w-0">
                <Eye className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0" />
                <span className="font-bold text-teal-950 dark:text-teal-100 truncate">
                  معاينة الأوقات المتاحة لمقرر {selectedItem.courseTitle} (
                  {compatibleAlternatives.length}{' '}
                  {compatibleAlternatives.length === 1 ? 'بديل' : 'بدائل'})
                </span>
                <span className="hidden sm:inline text-teal-700/85 dark:text-teal-300/85">
                  · اضغط على أي مربع متقطع للتبديل الفوري
                </span>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setInspectorMode('modal')}
                  className="h-7 px-2.5 rounded-md border border-teal-200 dark:border-teal-700 bg-white dark:bg-slate-900 text-teal-700 dark:text-teal-300 font-semibold hover:bg-teal-50 dark:hover:bg-slate-800 cursor-pointer"
                >
                  عودة للتفاصيل
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedCourseKey(null)}
                  aria-label="إنهاء المعاينة"
                  className="p-1 rounded-md text-teal-700 dark:text-teal-300 hover:bg-teal-100/70 dark:hover:bg-teal-900/50 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* Fit-to-screen full 5-day grid (zero horizontal overflow on mobile) */}
          <div className="w-full">
            {/* Day headers */}
            <div className="grid grid-cols-[42px_repeat(5,minmax(0,1fr))] sm:grid-cols-[72px_repeat(5,minmax(0,1fr))] border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60">
              <div className="py-2 sm:py-2.5 px-1 sm:px-2 text-center text-[10px] sm:text-xs font-semibold text-slate-500 dark:text-slate-400">
                الوقت
              </div>
              {WEEK_DAYS.map((day) => {
                const isOff = offDays.includes(day.code);
                return (
                  <div
                    key={day.code}
                    className={`py-2 sm:py-2.5 px-0.5 sm:px-2 text-center text-[11px] sm:text-xs font-bold border-r border-slate-200 dark:border-slate-800 truncate ${
                      isOff
                        ? 'text-slate-400 dark:text-slate-600 bg-slate-100/60 dark:bg-slate-900/40'
                        : 'text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    <span className="sm:hidden">{day.short}</span>
                    <span className="hidden sm:inline">{day.label}</span>
                    {isOff && (
                      <span className="hidden sm:inline mr-1 font-normal">
                        (أوف)
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Grid body */}
            <div
              className="grid grid-cols-[42px_repeat(5,minmax(0,1fr))] sm:grid-cols-[72px_repeat(5,minmax(0,1fr))] relative"
              style={{ height: `${gridHeight}px` }}
            >
              {/* Time labels */}
              <div className="relative bg-slate-50/40 dark:bg-slate-950/30">
                {hourMarks.slice(0, -1).map((h, i) => (
                  <div
                    key={h}
                    style={{
                      top: `${i * pxPerHour}px`,
                      height: `${pxPerHour}px`,
                    }}
                    className="absolute inset-x-0 px-0.5 sm:px-2 pt-1 text-center sm:text-right text-[10.5px] sm:text-xs font-semibold font-mono tabular-nums text-slate-600 dark:text-slate-300 border-b border-slate-100 dark:border-slate-800/70"
                  >
                    <span className="sm:hidden">{formatCompactHour(h)}</span>
                    <span className="hidden sm:inline">
                      {formatMinutes(h * 60)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Day columns */}
              {WEEK_DAYS.map((day) => {
                const isOff = offDays.includes(day.code);
                const dayBlocks = schedule.items.flatMap((item) =>
                  item.section.meetings
                    .filter((m) => m.day === day.code)
                    .map((m, idx) => ({
                      key: `${item.courseCode}-${item.courseTitle}-${item.section.crn}-${idx}`,
                      item,
                      meeting: m,
                    }))
                );

                // Group compatible alternative meetings for ghost preview on this day
                const ghostSlotGroups =
                  inspectorMode === 'preview' &&
                  selectedItem &&
                  onSelectAlternativeSection
                    ? (() => {
                        const grouped = new Map<
                          string,
                          {
                            startMin: number;
                            endMin: number;
                            sections: typeof compatibleAlternatives;
                          }
                        >();
                        for (const alt of compatibleAlternatives) {
                          for (const m of alt.meetings) {
                            if (m.day !== day.code) continue;
                            const slotKey = `${m.startMin}-${m.endMin}`;
                            const existing = grouped.get(slotKey);
                            if (existing) {
                              if (!existing.sections.some((s) => s.crn === alt.crn)) {
                                existing.sections.push(alt);
                              }
                            } else {
                              grouped.set(slotKey, {
                                startMin: m.startMin,
                                endMin: m.endMin,
                                sections: [alt],
                              });
                            }
                          }
                        }
                        return Array.from(grouped.values());
                      })()
                    : [];

                return (
                  <div
                    key={day.code}
                    className={`relative border-r border-slate-200 dark:border-slate-800 ${
                      isOff ? 'bg-slate-100/50 dark:bg-slate-950/50' : ''
                    }`}
                  >
                    {/* Hour lines */}
                    {hourMarks.slice(0, -1).map((h, i) => (
                      <div
                        key={h}
                        style={{
                          top: `${i * pxPerHour}px`,
                          height: `${pxPerHour}px`,
                        }}
                        className="absolute inset-x-0 border-b border-slate-100 dark:border-slate-800/70 pointer-events-none"
                      />
                    ))}

                    {/* Personal blocked / busy time slots */}
                    {enabledBlockedTimes
                      .filter((block) => block.days.includes(day.code))
                      .map((block) => {
                        const clampedStart = Math.max(
                          block.startMin,
                          gridStartMin
                        );
                        const clampedEnd = Math.min(block.endMin, gridEndMin);
                        if (clampedEnd <= clampedStart) return null;
                        const topPx =
                          ((clampedStart - gridStartMin) / 60) * pxPerHour;
                        const heightPx = Math.max(
                          28,
                          ((clampedEnd - clampedStart) / 60) * pxPerHour
                        );
                        const isCompact = heightPx < 48;

                        return (
                          <div
                            key={`blocked-${block.id}-${day.code}`}
                            style={{
                              top: `${topPx + 1}px`,
                              height: `${heightPx - 2}px`,
                            }}
                            title={`${block.label} • ${formatMinutes(block.startMin)} - ${formatMinutes(block.endMin)}`}
                            className="absolute inset-x-0.5 sm:inset-x-1 z-[5] pointer-events-none rounded-md sm:rounded-lg border border-dashed border-amber-400/90 dark:border-amber-600/70 bg-amber-50/80 dark:bg-amber-950/35 text-amber-900 dark:text-amber-200 px-1.5 py-1 overflow-hidden flex flex-col justify-center"
                          >
                            <div className="flex items-center gap-1 min-w-0">
                              <Clock className="w-3 h-3 shrink-0 text-amber-600 dark:text-amber-400" />
                              <span className="text-[10px] sm:text-[11px] font-bold truncate leading-tight">
                                {block.label}
                              </span>
                            </div>
                            {!isCompact && (
                              <span className="hidden sm:block text-[10px] font-medium text-amber-800/90 dark:text-amber-300/90 tabular-nums mt-0.5 truncate">
                                {formatShortTime(block.startMin)} -{' '}
                                {formatShortTime(block.endMin)}
                              </span>
                            )}
                          </div>
                        );
                      })}

                    {/* Ghost preview alternative slots */}
                    {ghostSlotGroups.map((slot) => {
                      const clampedStart = Math.max(
                        slot.startMin,
                        gridStartMin
                      );
                      const clampedEnd = Math.min(slot.endMin, gridEndMin);
                      if (clampedEnd <= clampedStart) return null;
                      const topPx =
                        ((clampedStart - gridStartMin) / 60) * pxPerHour;
                      const heightPx = Math.max(
                        44,
                        ((clampedEnd - clampedStart) / 60) * pxPerHour
                      );
                      // Prefer open section with most remaining seats
                      const sortedSecs = [...slot.sections].sort((a, b) => {
                        if (a.isClosed !== b.isClosed) return a.isClosed ? 1 : -1;
                        const sa = parseSeatInfo(a.status, a.isClosed)?.remaining ?? 0;
                        const sb = parseSeatInfo(b.status, b.isClosed)?.remaining ?? 0;
                        return sb - sa;
                      });
                      const primaryAlt = sortedSecs[0];
                      const extraCount = sortedSecs.length - 1;
                      const seat = parseSeatInfo(
                        primaryAlt.status,
                        primaryAlt.isClosed
                      );

                      return (
                        <button
                          key={`ghost-${day.code}-${slot.startMin}-${slot.endMin}`}
                          type="button"
                          onClick={() => {
                            if (!selectedItem || !onSelectAlternativeSection) return;
                            onSelectAlternativeSection(
                              getCourseKey({
                                code: selectedItem.courseCode,
                                title: selectedItem.courseTitle,
                              }),
                              primaryAlt.crn
                            );
                          }}
                          title={`اضغط للتبديل إلى شعبة ${primaryAlt.crn}${
                            primaryAlt.instructor ? ` (${primaryAlt.instructor})` : ''
                          }`}
                          style={{
                            top: `${topPx + 1}px`,
                            height: `${heightPx - 2}px`,
                          }}
                          className="absolute inset-x-0.5 sm:inset-x-1 z-20 rounded-md sm:rounded-lg border-2 border-dashed border-teal-600 dark:border-teal-400 bg-teal-50/90 dark:bg-teal-950/80 hover:bg-teal-100 dark:hover:bg-teal-900/80 text-teal-950 dark:text-teal-100 px-1 py-1 sm:px-2 sm:py-1.5 text-right overflow-hidden flex flex-col justify-between transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
                        >
                          <div className="flex items-start justify-between gap-1 min-w-0">
                            <span className="text-[10px] sm:text-[11px] font-bold truncate">
                              بديل متاح
                              {extraCount > 0 ? ` (+${extraCount})` : ''}
                            </span>
                            <span className="hidden sm:inline text-[11px] font-mono font-bold tabular-nums shrink-0">
                              {primaryAlt.crn}
                            </span>
                          </div>
                          {primaryAlt.instructor?.trim() && (
                            <div className="hidden sm:block text-[11px] font-semibold text-teal-900 dark:text-teal-200 truncate">
                              {primaryAlt.instructor.trim()}
                            </div>
                          )}
                          <div className="flex items-center justify-between gap-1 text-[9.5px] sm:text-[11px] font-semibold tabular-nums">
                            <span className="truncate">
                              {formatMinutes(slot.startMin)}–
                              {formatMinutes(slot.endMin)}
                            </span>
                            {seat && (
                              <span className="hidden sm:inline shrink-0 text-emerald-700 dark:text-emerald-300">
                                {seat.remaining} مقعد
                              </span>
                            )}
                          </div>
                        </button>
                      );
                    })}

                    {/* Lecture blocks */}
                    {dayBlocks.map(({ key, item, meeting }) => {
                      const clampedStart = Math.max(
                        meeting.startMin,
                        gridStartMin
                      );
                      const clampedEnd = Math.min(meeting.endMin, gridEndMin);
                      const topPx =
                        ((clampedStart - gridStartMin) / 60) * pxPerHour;
                      const heightPx = Math.max(
                        44,
                        ((clampedEnd - clampedStart) / 60) * pxPerHour
                      );
                      const colors = resolveColorClasses(item.color);
                      const seat = parseSeatInfo(
                        item.section.status,
                        item.section.isClosed
                      );
                      const isLowSeats = Boolean(
                        !item.section.isClosed &&
                          seat &&
                          seat.remaining > 0 &&
                          seat.remaining <= 3
                      );
                      const itemKey = getCourseKey({
                        code: item.courseCode,
                        title: item.courseTitle,
                      });
                      const isSelected = selectedCourseKey === itemKey;
                      const isPinned =
                        courseByKey.get(itemKey)?.pinnedCrn === item.section.crn;
                      const dimmedByPreview =
                        inspectorMode === 'preview' && selectedItem && !isSelected;

                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => {
                            setSelectedCourseKey(itemKey);
                            setInspectorMode('modal');
                          }}
                          title="اضغط لعرض التفاصيل وخيارات الشعبة والتبديل"
                          style={{
                            top: `${topPx + 1}px`,
                            height: `${heightPx - 2}px`,
                          }}
                          className={`absolute inset-x-0.5 sm:inset-x-1 rounded-md sm:rounded-lg border ${
                            colors.bg
                          } ${colors.border} ${
                            colors.text
                          } px-1 py-1 sm:px-2 sm:py-1.5 text-right overflow-hidden flex flex-col justify-between transition-all hover:scale-[1.01] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
                            isSelected
                              ? 'ring-2 ring-teal-700 dark:ring-teal-400 z-10'
                              : ''
                          } ${dimmedByPreview ? 'opacity-50' : ''}`}
                        >
                          <div className="flex items-start justify-between gap-0.5 sm:gap-1 min-w-0">
                            <span className="inline-flex items-center gap-1 min-w-0 text-[10px] sm:text-xs font-bold leading-tight">
                              {isPinned && (
                                <Pin
                                  className="w-3 h-3 shrink-0"
                                  aria-label="شعبة مثبتة"
                                />
                              )}
                              <span className="line-clamp-2 sm:line-clamp-none sm:truncate">
                                {item.courseTitle}
                              </span>
                            </span>
                            <span className="hidden sm:inline text-[11px] font-mono font-semibold tabular-nums shrink-0">
                              {item.section.crn}
                              {item.altCrns && item.altCrns.length > 0 && (
                                <span className="mr-1 font-sans text-[10px] opacity-80">
                                  (+{item.altCrns.length})
                                </span>
                              )}
                            </span>
                          </div>
                          {item.section.instructor?.trim() && (
                            <div className="hidden sm:flex items-center gap-1 text-[11.5px] font-semibold opacity-90 truncate leading-tight">
                              <User className="w-3 h-3 shrink-0 opacity-80" />
                              <span className="truncate">
                                {item.section.instructor.trim()}
                              </span>
                            </div>
                          )}
                          <div className="flex items-center justify-between gap-1 text-[9px] sm:text-[11px] font-semibold tabular-nums">
                            <span className="sm:hidden truncate">
                              {formatShortTime(meeting.startMin)}–
                              {formatShortTime(meeting.endMin)}
                            </span>
                            <span className="hidden sm:inline truncate">
                              {formatMinutes(meeting.startMin)} –{' '}
                              {formatMinutes(meeting.endMin)}
                            </span>
                            {item.section.isClosed ? (
                              <span className="hidden sm:inline text-rose-700 dark:text-rose-300 font-bold shrink-0">
                                مغلقة
                              </span>
                            ) : isLowSeats && seat ? (
                              <>
                                <span
                                  className="sm:hidden w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0"
                                  title={`متبقي ${seat.remaining} مقاعد فقط`}
                                />
                                <span className="hidden sm:inline px-1.5 py-0.5 rounded bg-amber-100/90 dark:bg-amber-900/70 text-amber-800 dark:text-amber-200 text-[10px] font-bold shrink-0">
                                  باقي {seat.remaining}
                                </span>
                              </>
                            ) : null}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Courses without fixed weekly lecture meetings (e.g. online / final-only) */}
          {(() => {
            const unscheduledItems = schedule.items.filter(
              (item) => item.section.meetings.length === 0
            );
            if (unscheduledItems.length === 0) return null;
            return (
              <div className="border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 px-3 sm:px-4 py-2.5 space-y-2">
                <div className="text-[11px] font-bold text-slate-600 dark:text-slate-400">
                  مقررات بدون أوقات محاضرات ثابتة ({unscheduledItems.length})
                </div>
                <div className="flex flex-wrap gap-2">
                  {unscheduledItems.map((item) => {
                    const colors = resolveColorClasses(item.color);
                    const itemKey = getCourseKey({
                      code: item.courseCode,
                      title: item.courseTitle,
                    });
                    const final = item.section.finals[0];
                    return (
                      <button
                        key={`${itemKey}-${item.section.crn}-unsched`}
                        type="button"
                        onClick={() => {
                          setSelectedCourseKey(itemKey);
                          setInspectorMode('modal');
                        }}
                        className={`rounded-lg border ${colors.bg} ${colors.border} ${colors.text} px-3 py-1.5 text-right text-xs flex flex-wrap items-center gap-x-2 gap-y-0.5 cursor-pointer hover:opacity-90 transition-opacity`}
                      >
                        <span className="font-bold">{item.courseTitle}</span>
                        <span className="font-mono text-[11px] opacity-80 tabular-nums">
                          {item.courseCode} · {item.section.crn}
                        </span>
                        {item.altCrns && item.altCrns.length > 0 && (
                          <span className="text-[10.5px] opacity-75 tabular-nums">
                            (+{item.altCrns.length} بديل)
                          </span>
                        )}
                        {final && (
                          <span className="text-[11px] font-semibold opacity-90 tabular-nums">
                            · فاينل {dayLabel(final.day)} {formatMinutes(final.startMin)}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })()}
        </div>
      ) : (
        <div className="p-2.5 sm:p-3.5 space-y-2.5">
          {/* Finals week quick-fill toolbar */}
          {onBulkAssignFinalsWeek && (
            <div className="no-print flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3 py-2">
              <div className="text-[11.5px] text-slate-600 dark:text-slate-400">
                <span className="font-semibold text-slate-800 dark:text-slate-200">
                  تعيين تواريخ أسبوع الاختبارات:
                </span>{' '}
                اختر تاريخ الأحد لبداية الأسبوع لحساب التواريخ تلقائياً.
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <input
                  type="date"
                  value={finalsWeekStart}
                  onChange={(e) => setFinalsWeekStart(e.target.value)}
                  aria-label="تاريخ بداية أسبوع الاختبارات النهائية"
                  className="h-8 px-2 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-mono tabular-nums text-slate-900 dark:text-slate-100"
                />
                <button
                  type="button"
                  disabled={!finalsWeekStart}
                  onClick={() => {
                    if (finalsWeekStart) {
                      onBulkAssignFinalsWeek(finalsWeekStart);
                    }
                  }}
                  className="h-8 px-2.5 rounded-md bg-teal-700 hover:bg-teal-800 disabled:bg-slate-300 dark:disabled:bg-slate-800 disabled:text-slate-500 text-white text-xs font-semibold inline-flex items-center gap-1 whitespace-nowrap transition-colors cursor-pointer disabled:cursor-not-allowed"
                >
                  <CalendarPlus className="w-3.5 h-3.5" />
                  <span>تعبئة</span>
                </button>
              </div>
            </div>
          )}

          {hasSameDayFinals && (
            <div className="flex items-center gap-2 rounded-lg border border-amber-200 dark:border-amber-800/70 bg-amber-50 dark:bg-amber-950/40 px-3 py-2 text-xs text-amber-900 dark:text-amber-200">
              <AlertTriangle className="w-3.5 h-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
              <span>
                تنبيه: يوجد أكثر من اختبار نهائي في نفس اليوم أو التاريخ ضمن هذا
                الجدول.
              </span>
            </div>
          )}

          {consecutiveExamKeys.size > 0 && (
            <div className="flex items-center gap-2 rounded-lg border border-sky-200 dark:border-sky-800/70 bg-sky-50/80 dark:bg-sky-950/40 px-3 py-2 text-xs text-sky-900 dark:text-sky-200">
              <Clock className="w-3.5 h-3.5 shrink-0 text-sky-600 dark:text-sky-400" />
              <span>
                ملاحظة: يوجد اختباران في يومين متتاليين بدون يوم راحة بينهما
                (مُميّزان بشارة «متتالي»).
              </span>
            </div>
          )}

          {/* Finals Header & Calendar Export */}
          {(() => {
            const totalScheduled = sortedFinalItems.filter(
              (item) =>
                item.section.finals.length > 0 &&
                Boolean(item.section.finals[0]?.date?.trim())
            ).length;

            return (
              <div className="space-y-2">
                <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/60 px-3.5 py-2.5">
                  <div className="space-y-0.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-slate-100 tabular-nums">
                      <span>
                        الاختبارات النهائية ({totalScheduled}/
                        {sortedFinalItems.length})
                      </span>
                      {nextExamEntry && (
                        <span className="text-[11.5px] font-semibold text-teal-700 dark:text-teal-300">
                          · الأقرب: {nextExamEntry.item.courseTitle} (
                          {formatDaysRemaining(nextExamEntry.days)})
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      قد تكون مواعيد الاختبارات غير دقيقة — يُرجى مطابقتها مع نظام
                      بانر.
                    </p>
                  </div>

                  <div className="relative shrink-0" ref={calendarMenuRef}>
                    <button
                      type="button"
                      disabled={totalScheduled === 0}
                      onClick={() => setIsCalendarMenuOpen((v) => !v)}
                      className="h-9 px-3 rounded-lg bg-teal-700 hover:bg-teal-800 disabled:opacity-50 disabled:cursor-not-allowed text-white text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer"
                    >
                      <CalendarPlus className="w-3.5 h-3.5" />
                      <span>تصدير للتقويم</span>
                    </button>

                    {isCalendarMenuOpen && (
                      <>
                        <div
                          onClick={() => setIsCalendarMenuOpen(false)}
                          aria-hidden="true"
                          className="fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-[1px] sm:hidden"
                        />
                        <div className="fixed inset-x-3 bottom-[max(1rem,env(safe-area-inset-bottom))] z-50 max-h-[80vh] overflow-y-auto rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-2xl p-4 space-y-3 sm:absolute sm:inset-x-auto sm:bottom-auto sm:left-0 sm:top-full sm:mt-2 sm:w-72 sm:max-w-[calc(100vw-2rem)] sm:max-h-none sm:overflow-visible sm:z-30 sm:rounded-xl sm:shadow-xl sm:p-3">
                          <div className="space-y-1">
                            <div className="flex items-center justify-between gap-2">
                              <div className="flex items-center gap-1.5 text-sm sm:text-xs font-extrabold text-slate-900 dark:text-white">
                                <Bell className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-teal-700 dark:text-teal-400" />
                                <span>تنبيه قبل كل اختبار</span>
                              </div>
                              <button
                                type="button"
                                onClick={() => setIsCalendarMenuOpen(false)}
                                aria-label="إغلاق"
                                className="sm:hidden p-1 -m-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </div>
                            <p className="text-xs sm:text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                              ينزل ملف متوافق مع تقويم الآيفون وجوجل وأوتلوك بتوقيت الرياض.
                            </p>
                          </div>

                          <div className="space-y-1.5 sm:space-y-1">
                            {CALENDAR_REMINDER_OPTIONS.map((opt) => (
                              <button
                                key={opt.id}
                                type="button"
                                onClick={() => setCalendarReminder(opt.id)}
                                className={`w-full text-right px-3 py-2.5 sm:px-2.5 sm:py-2 rounded-lg text-xs font-semibold flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                                  calendarReminder === opt.id
                                    ? 'bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-teal-200 border border-teal-200 dark:border-teal-800'
                                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-transparent'
                                }`}
                              >
                                <span>{opt.label}</span>
                                {calendarReminder === opt.id && (
                                  <Check className="w-3.5 h-3.5 shrink-0 text-teal-700 dark:text-teal-400" />
                                )}
                              </button>
                            ))}
                          </div>

                          <button
                            type="button"
                            onClick={handleExportAllFinals}
                            className="w-full h-10 sm:h-9 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                          >
                            <CalendarPlus className="w-3.5 h-3.5" />
                            <span>تنزيل ملف التقويم ({totalScheduled})</span>
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                {calendarExportNotice && (
                  <div className="flex items-center justify-between gap-2 rounded-lg border border-emerald-200 dark:border-emerald-800/70 bg-emerald-50/90 dark:bg-emerald-950/40 px-3 py-2 text-xs font-semibold text-emerald-900 dark:text-emerald-200">
                    <span className="inline-flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <span>{calendarExportNotice}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => setCalendarExportNotice(null)}
                      aria-label="إغلاق الإشعار"
                      className="p-0.5 rounded hover:bg-emerald-200/60 dark:hover:bg-emerald-900/60 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            );
          })()}

          {/* Grouped-by-Day Finals Cards with Date + Countdown Header Bar & Hijri Date */}
          {(() => {
            interface FinalGroup {
              key: string;
              date?: string;
              day?: string;
              daysUntil: number | null;
              items: typeof sortedFinalItems;
            }
            const groups: FinalGroup[] = [];
            const groupMap = new Map<string, FinalGroup>();

            for (const item of sortedFinalItems) {
              const final = item.section.finals[0];
              const gKey = final?.date?.trim()
                ? `date:${final.date.trim()}`
                : final?.day
                ? `day:${final.day}`
                : 'unscheduled';
              let group = groupMap.get(gKey);
              if (!group) {
                group = {
                  key: gKey,
                  date: final?.date?.trim() || undefined,
                  day: final?.day || undefined,
                  daysUntil: getDaysUntilExam(final?.date),
                  items: [],
                };
                groupMap.set(gKey, group);
                groups.push(group);
              }
              group.items.push(item);
            }

            return (
              <div className="space-y-3">
                {groups.map((group) => {
                  const isClashDay =
                    group.key !== 'unscheduled' && group.items.length > 1;
                  const isNextDayGroup = Boolean(
                    nextExamEntry &&
                      group.items.some(
                        (it) =>
                          getCourseKey({
                            code: it.courseCode,
                            title: it.courseTitle,
                          }) === nextExamEntry.itemKey
                      )
                  );
                  const isConsecutiveGroup = group.items.some((it) =>
                    consecutiveExamKeys.has(
                      getCourseKey({
                        code: it.courseCode,
                        title: it.courseTitle,
                      })
                    )
                  );
                  const hijriDateLabel = formatHijriDate(group.date);
                  const remainingLabel =
                    group.key === 'unscheduled'
                      ? 'غير محدد'
                      : formatDaysRemaining(group.daysUntil);

                  const dayHeading =
                    group.key === 'unscheduled'
                      ? 'بدون اختبار نهائي محدد'
                      : group.date
                      ? `${dayLabel(group.day || '')} – ${formatShortGregorianDate(
                          group.date
                        )}`
                      : dayLabel(group.day || '');

                  return (
                    <div
                      key={group.key}
                      className="print:break-inside-avoid space-y-1.5"
                    >
                      {/* Slim Day + Countdown Header Bar */}
                      <div
                        className={`flex items-center justify-between gap-2 rounded-lg px-3 py-1.5 text-xs sm:text-[13px] font-bold border ${
                          isClashDay
                            ? 'bg-amber-100/90 dark:bg-amber-950/60 border-amber-300 dark:border-amber-800/80 text-amber-950 dark:text-amber-100'
                            : isNextDayGroup
                            ? 'bg-teal-50 dark:bg-teal-950/55 border-teal-200 dark:border-teal-800/70 text-teal-950 dark:text-teal-100'
                            : 'bg-slate-100/90 dark:bg-slate-800/85 border-slate-200/80 dark:border-slate-700/70 text-slate-900 dark:text-slate-100'
                        }`}
                      >
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 min-w-0 tabular-nums">
                          <span>{dayHeading}</span>
                          {isNextDayGroup && (
                            <span className="inline-flex items-center px-1.5 py-0.5 rounded bg-teal-700 text-white text-[10px] font-bold leading-none">
                              الأقرب
                            </span>
                          )}
                          {isClashDay && (
                            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-900 dark:text-amber-100 text-[10px] font-bold leading-none">
                              <AlertTriangle className="w-3 h-3" />
                              <span>{group.items.length} اختبارات نفس اليوم</span>
                            </span>
                          )}
                          {isConsecutiveGroup && !isClashDay && (
                            <span className="inline-flex items-center px-1.5 py-0.5 rounded bg-sky-500/15 text-sky-900 dark:text-sky-200 text-[10px] font-bold leading-none">
                              متتالي
                            </span>
                          )}
                        </div>
                        <span className="text-[11.5px] sm:text-xs font-extrabold tabular-nums whitespace-nowrap shrink-0">
                          {remainingLabel}
                        </span>
                      </div>

                      {/* Full-Color Exam Card(s) for This Day */}
                      <div className="space-y-1.5">
                        {group.items.map((item) => {
                          const final = item.section.finals[0];
                          const colors = resolveColorClasses(item.color);
                          const itemKey = getCourseKey({
                            code: item.courseCode,
                            title: item.courseTitle,
                          });
                          return (
                            <div
                              key={`${item.courseCode}-${item.courseTitle}-${item.section.crn}-final-card`}
                              className={`rounded-lg border-2 ${colors.bg} ${colors.border} ${colors.text} px-3 py-2.5 sm:px-4 sm:py-2.5 transition-colors hover:brightness-[0.985] dark:hover:brightness-105 ${
                                isClashDay
                                  ? 'ring-1 ring-amber-400/70 dark:ring-amber-500/60'
                                  : ''
                              }`}
                            >
                              <div className="flex items-start justify-between gap-2.5">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setSelectedCourseKey(itemKey);
                                    setInspectorMode('modal');
                                  }}
                                  className="flex-1 min-w-0 text-right space-y-1.5 cursor-pointer focus-visible:outline-none focus-visible:underline"
                                >
                                  {/* Line 1: Course Title + Code + Instructor */}
                                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                                    <span className="text-sm sm:text-[15px] font-extrabold leading-snug">
                                      {item.courseTitle}
                                    </span>
                                    <span className="font-mono text-[11px] font-bold opacity-70 tabular-nums">
                                      {item.courseCode}
                                    </span>
                                    {item.section.instructor?.trim() && (
                                      <span className="inline-flex items-center gap-1 text-[11.5px] font-semibold opacity-80 truncate max-w-[200px]">
                                        <User className="w-3 h-3 shrink-0 opacity-75" />
                                        <span className="truncate">
                                          {item.section.instructor.trim()}
                                        </span>
                                      </span>
                                    )}
                                  </div>

                                  {/* Line 2: Hijri Date + Time Range */}
                                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-[13px] font-semibold tabular-nums">
                                    {hijriDateLabel && (
                                      <span className="whitespace-nowrap opacity-90">
                                        {hijriDateLabel}
                                      </span>
                                    )}
                                    <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                                      <Clock className="w-3.5 h-3.5 shrink-0 opacity-80" />
                                      <span className="font-mono font-bold text-xs sm:text-[12.5px]">
                                        {final
                                          ? `${formatMinutes(final.startMin)} – ${formatMinutes(final.endMin)}`
                                          : 'الوقت غير محدد'}
                                      </span>
                                    </span>
                                    {item.section.meetings.length === 0 && (
                                      <span className="text-[11px] opacity-75 whitespace-nowrap">
                                        · بدون محاضرات حضورية
                                      </span>
                                    )}
                                  </div>
                                </button>

                                {/* CRN Copy Button */}
                                <button
                                  type="button"
                                  onClick={() =>
                                    void handleCopyCrn(item.section.crn)
                                  }
                                  title="نسخ الرقم المرجعي (CRN)"
                                  className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-white/75 dark:bg-slate-950/55 border border-current/20 hover:bg-white dark:hover:bg-slate-900 font-mono text-[11.5px] font-bold tabular-nums transition-colors cursor-pointer shrink-0"
                                >
                                  <span>{item.section.crn}</span>
                                  {copiedCrn === item.section.crn ? (
                                    <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                                  ) : (
                                    <Copy className="w-3 h-3 opacity-65" />
                                  )}
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            );
          })()}
        </div>
      )}
      {mobileBottomNavSlot}
      </div>
      {courseActionModal}
    </div>
  );
};
