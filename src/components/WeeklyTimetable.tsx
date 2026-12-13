import React, { useMemo, useState } from 'react';
import {
  Copy,
  Check,
  Calendar,
  Clock,
  AlertTriangle,
  CalendarPlus,
  LayoutList,
  Ban,
  X,
  ArrowLeftRight,
} from 'lucide-react';
import type {
  Course,
  FinalExam,
  GeneratedSchedule,
} from '../types/schedule';
import {
  WEEK_DAYS,
  dayCodeFromDate,
  dayLabel,
  formatCompactMeetings,
  formatMinutes,
  formatReadableDate,
  getCompatibleAlternativeSections,
  getCourseKey,
  parseSeatInfo,
  resolveColorClasses,
} from '../utils/scheduleEngine';

interface WeeklyTimetableProps {
  schedule: GeneratedSchedule;
  courses: Course[];
  offDays: string[];
  constraints: {
    minTime: number;
    maxTime: number;
    excludeClosed: boolean;
    preventSameDayExams: boolean;
  };
  onUpdateSectionFinal: (
    courseCode: string,
    crn: string,
    finalExam: FinalExam | null
  ) => void;
  onBulkAssignFinalsWeek?: (sundayDateStr: string) => void;
  onQuickExcludeCrn?: (
    courseKey: string,
    crn: string,
    courseTitle: string
  ) => void;
  onSelectAlternativeSection?: (courseKey: string, targetCrn: string) => void;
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

export const WeeklyTimetable: React.FC<WeeklyTimetableProps> = ({
  schedule,
  courses,
  offDays,
  constraints,
  onUpdateSectionFinal,
  onBulkAssignFinalsWeek,
  onQuickExcludeCrn,
  onSelectAlternativeSection,
}) => {
  const [viewMode, setViewMode] = useState<'week' | 'daily' | 'finals'>('week');
  const [copiedCrn, setCopiedCrn] = useState<string | null>(null);
  const [finalsWeekStart, setFinalsWeekStart] = useState('');
  const [selectedCourseKey, setSelectedCourseKey] = useState<string | null>(
    null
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
      }
    );
  }, [selectedItem, courses, schedule, offDays, constraints]);

  const handleCopyCrn = async (crn: string) => {
    try {
      await navigator.clipboard.writeText(crn);
      setCopiedCrn(crn);
      setTimeout(() => setCopiedCrn(null), 1500);
    } catch {
      // ignore clipboard restrictions
    }
  };

  // Compute grid hours dynamically around classes (minimum 7:00 - 16:00, up to 22:00)
  const startHour = Math.max(
    7,
    Math.min(8, Math.floor(schedule.earliestStart / 60))
  );
  const endHour = Math.min(
    22,
    Math.max(15, Math.ceil(schedule.latestEnd / 60))
  );
  const totalHours = Math.max(8, endHour - startHour);
  const gridStartMin = startHour * 60;
  const gridEndMin = endHour * 60;
  const pxPerHour = 68;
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

  // Detect same-day exams in current schedule for warning display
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

  const selectedCoursePanel = selectedItem ? (
    <div className="no-print border-t border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-950/90 p-3.5 sm:p-4 space-y-3 text-xs">
      {/* Header row with current section info & quick actions */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`w-2.5 h-2.5 rounded-sm shrink-0 ${
                resolveColorClasses(selectedItem.color).badge
              }`}
              aria-hidden="true"
            />
            <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {selectedItem.courseTitle}
            </span>
            <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400">
              {selectedItem.courseCode}
            </span>
            {(() => {
              const seat = parseSeatInfo(
                selectedItem.section.status,
                selectedItem.section.isClosed
              );
              if (!seat) return null;
              return (
                <span
                  className={`font-semibold tabular-nums ${
                    seat.remaining === 0
                      ? 'text-rose-600 dark:text-rose-400'
                      : seat.remaining <= 5
                      ? 'text-amber-600 dark:text-amber-400'
                      : 'text-emerald-600 dark:text-emerald-400'
                  }`}
                >
                  · {seat.remaining} / {seat.capacity} مقعد
                </span>
              );
            })()}
          </div>
          <div className="text-xs font-medium text-slate-800 dark:text-slate-200 tabular-nums flex flex-wrap items-center gap-x-2.5 gap-y-1 pt-0.5">
            <span>{formatCompactMeetings(selectedItem.section.meetings)}</span>
            {selectedItem.section.finals[0] && (
              <>
                <span aria-hidden="true" className="text-slate-400">·</span>
                <span className="font-semibold text-indigo-700 dark:text-indigo-300">
                  فاينل: {dayLabel(selectedItem.section.finals[0].day)}
                  {selectedItem.section.finals[0].date
                    ? ` · ${formatReadableDate(selectedItem.section.finals[0].date)}`
                    : ''}{' '}
                  · {formatMinutes(selectedItem.section.finals[0].startMin)}–
                  {formatMinutes(selectedItem.section.finals[0].endMin)}
                </span>
              </>
            )}
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => void handleCopyCrn(selectedItem.section.crn)}
            className="h-8 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-mono font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            {copiedCrn === selectedItem.section.crn ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span>نُسخ {selectedItem.section.crn}</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>نسخ {selectedItem.section.crn}</span>
              </>
            )}
          </button>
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
              className="h-8 px-2.5 rounded-lg border border-rose-200 dark:border-rose-800/70 bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-100 dark:hover:bg-rose-900/50 text-rose-700 dark:text-rose-300 text-xs font-semibold inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
            >
              <Ban className="w-3.5 h-3.5" />
              <span>امتلأت (بديل)</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setSelectedCourseKey(null)}
            aria-label="إغلاق التفاصيل"
            className="p-1.5 rounded-md text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Compatible Alternative Sections List */}
      {onSelectAlternativeSection && (
        <div className="pt-2.5 border-t border-slate-200/80 dark:border-slate-800 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 font-bold text-slate-800 dark:text-slate-200">
              <ArrowLeftRight className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              <span>
                الشعب البديلة المتوافقة مع هذا الجدول (
                {compatibleAlternatives.length})
              </span>
            </div>
            {compatibleAlternatives.length > 0 && (
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                اضغط على أي شعبة للتبديل الفوري
              </span>
            )}
          </div>

          {compatibleAlternatives.length === 0 ? (
            <div className="rounded-lg border border-slate-200/80 dark:border-slate-800 bg-white/70 dark:bg-slate-900/60 px-3 py-2 text-[11px] text-slate-500 dark:text-slate-400">
              لا توجد شعب بديلة أخرى لهذا المقرر تتوافق مع أوقات بقية مواد هذا
              الجدول والقيود الحالية.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 max-h-52 overflow-y-auto pl-0.5">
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
                    className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-indigo-400 dark:hover:border-indigo-500 hover:bg-indigo-50/40 dark:hover:bg-indigo-950/30 p-2.5 text-right space-y-1 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 tabular-nums">
                        <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                          {alt.crn}
                        </span>
                        {alt.isClosed ? (
                          <span className="text-[10px] font-semibold text-rose-600 dark:text-rose-400">
                            · مغلقة
                          </span>
                        ) : altSeat ? (
                          <span
                            className={`text-[10px] font-semibold ${
                              altSeat.remaining <= 5
                                ? 'text-amber-600 dark:text-amber-400'
                                : 'text-emerald-600 dark:text-emerald-400'
                            }`}
                          >
                            · {altSeat.remaining}/{altSeat.capacity} مقعد
                          </span>
                        ) : null}
                      </div>
                      <span className="text-[10px] font-semibold text-indigo-600 dark:text-indigo-400">
                        تبديل
                      </span>
                    </div>

                    <div className="text-xs font-medium text-slate-800 dark:text-slate-100 tabular-nums leading-snug">
                      {formatCompactMeetings(alt.meetings)}
                    </div>

                    {altFinal && (
                      <div className="text-[11.5px] font-medium text-slate-700 dark:text-slate-300 tabular-nums">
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
  ) : null;

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2.5 px-3 sm:px-4 py-3 border-b border-slate-200 dark:border-slate-800">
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
            onClick={() => setViewMode('daily')}
            className={`px-2.5 sm:px-3 py-1.5 rounded-md text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer ${
              viewMode === 'daily'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <LayoutList className="w-3.5 h-3.5" />
            <span>قائمة يومية</span>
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
                      const itemKey = getCourseKey({
                        code: item.courseCode,
                        title: item.courseTitle,
                      });
                      const isSelected = selectedCourseKey === itemKey;

                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => {
                            setSelectedCourseKey(itemKey);
                            void handleCopyCrn(item.section.crn);
                          }}
                          title="اضغط لعرض التفاصيل والشعب البديلة ونسخ الرقم المرجعي"
                          style={{
                            top: `${topPx + 1}px`,
                            height: `${heightPx - 2}px`,
                          }}
                          className={`absolute inset-x-0.5 sm:inset-x-1 rounded-md sm:rounded-lg border ${
                            colors.bg
                          } ${colors.border} ${
                            colors.text
                          } px-1 py-1 sm:px-2 sm:py-1.5 text-right overflow-hidden flex flex-col justify-between transition-transform hover:scale-[1.01] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                            isSelected
                              ? 'ring-2 ring-indigo-600 dark:ring-indigo-400 z-10'
                              : ''
                          }`}
                        >
                          <div className="flex items-start justify-between gap-0.5 sm:gap-1 min-w-0">
                            <span className="text-[10px] sm:text-xs font-bold leading-tight line-clamp-2 sm:line-clamp-none sm:truncate">
                              {item.courseTitle}
                            </span>
                            <span className="hidden sm:inline text-[11px] font-mono font-semibold tabular-nums shrink-0">
                              {item.section.crn}
                            </span>
                          </div>
                          <div className="flex items-center justify-between gap-1 text-[9.5px] sm:text-[11px] font-semibold tabular-nums">
                            <span className="sm:hidden truncate">
                              {formatMinutes(meeting.startMin)}
                            </span>
                            <span className="hidden sm:inline truncate">
                              {formatMinutes(meeting.startMin)} –{' '}
                              {formatMinutes(meeting.endMin)}
                            </span>
                            {copiedCrn === item.section.crn ? (
                              <span className="hidden sm:inline-flex items-center gap-0.5 text-emerald-700 dark:text-emerald-300 font-bold shrink-0">
                                <Check className="w-3 h-3" /> نُسخ
                              </span>
                            ) : item.section.isClosed ? (
                              <span className="hidden sm:inline text-rose-700 dark:text-rose-300 font-bold shrink-0">
                                مغلقة
                              </span>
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

          {selectedCoursePanel}
        </div>
      ) : viewMode === 'daily' ? (
        <div>
          <div className="p-3 sm:p-4 space-y-3">
            {WEEK_DAYS.map((day) => {
              const isOff = offDays.includes(day.code);
              const dayClasses = schedule.items
                .flatMap((item) =>
                  item.section.meetings
                    .filter((m) => m.day === day.code)
                    .map((m) => ({ item, meeting: m }))
                )
                .sort((a, b) => a.meeting.startMin - b.meeting.startMin);

              return (
                <div
                  key={day.code}
                  className="rounded-lg border border-slate-200 dark:border-slate-800 overflow-hidden"
                >
                  <div className="px-3 py-2 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-900 dark:text-slate-100">
                      {day.label}
                    </span>
                    <span className="text-slate-500 dark:text-slate-400 tabular-nums">
                      {isOff
                        ? 'يوم إجازة (أوف)'
                        : dayClasses.length === 0
                        ? 'لا توجد محاضرات'
                        : `${dayClasses.length} محاضرات`}
                    </span>
                  </div>

                  {dayClasses.length > 0 && (
                    <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
                      {dayClasses.map(({ item, meeting }, idx) => {
                        const colors = resolveColorClasses(item.color);
                        const seat = parseSeatInfo(
                          item.section.status,
                          item.section.isClosed
                        );
                        const itemKey = getCourseKey({
                          code: item.courseCode,
                          title: item.courseTitle,
                        });
                        return (
                          <div
                            key={`${item.courseCode}-${item.section.crn}-${idx}`}
                            className="p-3 flex items-center justify-between gap-3 text-xs"
                          >
                            <button
                              type="button"
                              onClick={() => setSelectedCourseKey(itemKey)}
                              className="flex items-start gap-2.5 min-w-0 text-right cursor-pointer"
                            >
                              <span
                                className={`w-2 h-8 rounded-sm shrink-0 mt-0.5 ${colors.badge}`}
                                aria-hidden="true"
                              />
                              <div className="min-w-0 space-y-1">
                                <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100 truncate">
                                  {item.courseTitle}
                                </div>
                                <div className="text-xs font-semibold text-slate-800 dark:text-slate-200 tabular-nums">
                                  {formatMinutes(meeting.startMin)} –{' '}
                                  {formatMinutes(meeting.endMin)}
                                  {seat && (
                                    <>
                                      <span
                                        className="mx-1.5 text-slate-400"
                                        aria-hidden="true"
                                      >
                                        ·
                                      </span>
                                      <span
                                        className={
                                          seat.remaining === 0
                                            ? 'text-rose-600 dark:text-rose-400 font-semibold'
                                            : seat.remaining <= 5
                                            ? 'text-amber-600 dark:text-amber-400 font-semibold'
                                            : 'text-emerald-600 dark:text-emerald-400 font-semibold'
                                        }
                                      >
                                        {seat.remaining}/{seat.capacity} مقعد
                                      </span>
                                    </>
                                  )}
                                </div>
                                {item.section.finals[0] && (
                                  <div className="text-[11.5px] font-medium text-slate-600 dark:text-slate-300 tabular-nums">
                                    فاينل: {dayLabel(item.section.finals[0].day)}
                                    {item.section.finals[0].date
                                      ? ` · ${formatReadableDate(
                                          item.section.finals[0].date
                                        )}`
                                      : ''}{' '}
                                    · {formatMinutes(item.section.finals[0].startMin)}
                                  </div>
                                )}
                              </div>
                            </button>

                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                type="button"
                                onClick={() => setSelectedCourseKey(itemKey)}
                                title="عرض الشعب البديلة المتوافقة"
                                className="h-8 px-2 rounded-md border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 inline-flex items-center gap-1 cursor-pointer"
                              >
                                <ArrowLeftRight className="w-3 h-3" />
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  void handleCopyCrn(item.section.crn)
                                }
                                className="h-8 px-2 rounded-md border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 font-mono tabular-nums font-semibold text-indigo-600 dark:text-indigo-400 inline-flex items-center gap-1 cursor-pointer"
                              >
                                <span>{item.section.crn}</span>
                                {copiedCrn === item.section.crn ? (
                                  <Check className="w-3 h-3 text-emerald-600" />
                                ) : (
                                  <Copy className="w-3 h-3 opacity-60" />
                                )}
                              </button>
                              {onQuickExcludeCrn && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    onQuickExcludeCrn(
                                      itemKey,
                                      item.section.crn,
                                      item.courseTitle
                                    )
                                  }
                                  title="امتلأت الشعبة — استبعاد وعرض خطة بديلة"
                                  className="h-8 px-2 rounded-md border border-rose-200 dark:border-rose-800/70 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 inline-flex items-center gap-1 cursor-pointer"
                                >
                                  <Ban className="w-3 h-3" />
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          {selectedCoursePanel}
        </div>
      ) : (
        <div className="p-3 sm:p-4 space-y-4">
          {/* Finals week quick-fill toolbar */}
          {onBulkAssignFinalsWeek && (
            <div className="no-print flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3">
              <div className="text-xs text-slate-600 dark:text-slate-400">
                <span className="font-semibold text-slate-800 dark:text-slate-200">
                  تعيين تواريخ أسبوع الاختبارات تلقائياً:
                </span>{' '}
                اختر تاريخ يوم الأحد لبداية أسبوع الفاينل ليتم حساب تواريخ الأيام
                تلقائياً، أو عدّل تاريخ كل مقرر من الجدول.
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <input
                  type="date"
                  value={finalsWeekStart}
                  onChange={(e) => setFinalsWeekStart(e.target.value)}
                  aria-label="تاريخ بداية أسبوع الاختبارات النهائية"
                  className="h-9 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-mono tabular-nums text-slate-900 dark:text-slate-100"
                />
                <button
                  type="button"
                  disabled={!finalsWeekStart}
                  onClick={() => {
                    if (finalsWeekStart) {
                      onBulkAssignFinalsWeek(finalsWeekStart);
                    }
                  }}
                  className="h-9 px-3 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 dark:disabled:bg-slate-800 disabled:text-slate-500 text-white text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer disabled:cursor-not-allowed"
                >
                  <CalendarPlus className="w-3.5 h-3.5" />
                  <span>تعبئة التواريخ</span>
                </button>
              </div>
            </div>
          )}

          {hasSameDayFinals && (
            <div className="flex items-center gap-2 rounded-lg border border-amber-200 dark:border-amber-800/70 bg-amber-50 dark:bg-amber-950/40 p-3 text-xs text-amber-900 dark:text-amber-200">
              <AlertTriangle className="w-4 h-4 shrink-0 text-amber-600 dark:text-amber-400" />
              <span>
                تنبيه: يوجد أكثر من اختبار نهائي في نفس اليوم أو التاريخ ضمن هذا
                الجدول.
              </span>
            </div>
          )}

          {/* Mobile Stacked Finals Cards (fits 100% width cleanly) */}
          <div className="sm:hidden space-y-2.5">
            {sortedFinalItems.map((item) => {
              const final = item.section.finals[0];
              const seat = parseSeatInfo(
                item.section.status,
                item.section.isClosed
              );
              const dateKey = final?.date?.trim()
                ? `date:${final.date.trim()}`
                : final?.day
                ? `day:${final.day}`
                : '';
              const isRepeatedDay =
                Boolean(dateKey) && (examDateCounts.get(dateKey) ?? 0) > 1;

              return (
                <div
                  key={`${item.courseCode}-${item.courseTitle}-${item.section.crn}-mob`}
                  className={`rounded-lg border p-3 space-y-2 text-xs ${
                    isRepeatedDay
                      ? 'border-amber-300 dark:border-amber-800 bg-amber-50/40 dark:bg-amber-950/20'
                      : 'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/60'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-2 min-w-0">
                      <span
                        className={`w-2 h-7 rounded-sm shrink-0 mt-0.5 ${
                          resolveColorClasses(item.color).badge
                        }`}
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <div className="font-bold text-slate-900 dark:text-slate-100">
                          {item.courseTitle}
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                          رمز {item.courseCode}
                          {seat
                            ? ` · ${seat.remaining}/${seat.capacity} مقعد`
                            : item.section.isClosed
                            ? ' · مغلقة'
                            : ' · مفتوحة'}
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => void handleCopyCrn(item.section.crn)}
                      className="font-mono tabular-nums font-semibold text-indigo-600 dark:text-indigo-400 inline-flex items-center gap-1 shrink-0 cursor-pointer"
                    >
                      <span>{item.section.crn}</span>
                      {copiedCrn === item.section.crn ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="w-3 h-3 opacity-70" />
                      )}
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200/70 dark:border-slate-800/70 tabular-nums">
                    <div className="space-y-0.5 text-slate-800 dark:text-slate-200">
                      <div className="text-xs font-bold">
                        {final ? dayLabel(final.day) : 'غير محدد'}
                        {final?.date ? ` · ${formatReadableDate(final.date)}` : ''}
                      </div>
                      {final && (
                        <div className="text-xs font-semibold text-indigo-700 dark:text-indigo-300">
                          {formatMinutes(final.startMin)} –{' '}
                          {formatMinutes(final.endMin)}
                        </div>
                      )}
                    </div>
                    <input
                      type="date"
                      value={final?.date || ''}
                      onChange={(e) => {
                        const newDate = e.target.value;
                        const base: FinalExam = final ?? {
                          day: dayCodeFromDate(newDate) || 'U',
                          date: newDate,
                          startMin: 480,
                          endMin: 600,
                        };
                        onUpdateSectionFinal(
                          getCourseKey({
                            code: item.courseCode,
                            title: item.courseTitle,
                          }),
                          item.section.crn,
                          {
                            ...base,
                            day: base.day || dayCodeFromDate(newDate) || 'U',
                            date: newDate,
                          }
                        );
                      }}
                      aria-label={`تاريخ الاختبار النهائي لمقرر ${item.courseTitle}`}
                      className="h-9 px-2.5 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100"
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Desktop Finals Table */}
          <div className="hidden sm:block overflow-x-auto">
            <table className="w-full text-right text-sm border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
                  <th className="py-2.5 px-3 font-semibold">المقرر</th>
                  <th className="py-2.5 px-3 font-semibold">الرقم المرجعي</th>
                  <th className="py-2.5 px-3 font-semibold">اليوم</th>
                  <th className="py-2.5 px-3 font-semibold">التاريخ</th>
                  <th className="py-2.5 px-3 font-semibold">الوقت</th>
                  <th className="py-2.5 px-3 font-semibold">المقاعد / الحالة</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {sortedFinalItems.map((item) => {
                  const final = item.section.finals[0];
                  const seat = parseSeatInfo(
                    item.section.status,
                    item.section.isClosed
                  );
                  const dateKey = final?.date?.trim()
                    ? `date:${final.date.trim()}`
                    : final?.day
                    ? `day:${final.day}`
                    : '';
                  const isRepeatedDay =
                    Boolean(dateKey) && (examDateCounts.get(dateKey) ?? 0) > 1;

                  return (
                    <tr
                      key={`${item.courseCode}-${item.courseTitle}-${item.section.crn}`}
                      className={`hover:bg-slate-50 dark:hover:bg-slate-800/40 ${
                        isRepeatedDay
                          ? 'bg-amber-50/40 dark:bg-amber-950/20'
                          : ''
                      }`}
                    >
                      <td className="py-3 px-3 font-semibold text-slate-900 dark:text-slate-100">
                        <span className="inline-flex items-center gap-2">
                          <span
                            className={`w-2.5 h-2.5 rounded-sm shrink-0 ${
                              resolveColorClasses(item.color).badge
                            }`}
                            aria-hidden="true"
                          />
                          <span>{item.courseTitle}</span>
                          <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                            {item.courseCode}
                          </span>
                        </span>
                      </td>
                      <td className="py-3 px-3 font-mono tabular-nums text-slate-700 dark:text-slate-300">
                        <button
                          type="button"
                          onClick={() => void handleCopyCrn(item.section.crn)}
                          className="inline-flex items-center gap-1.5 hover:text-indigo-600 dark:hover:text-indigo-400 cursor-pointer"
                        >
                          <span>{item.section.crn}</span>
                          {copiedCrn === item.section.crn ? (
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                          ) : (
                            <Copy className="w-3 h-3 opacity-60" />
                          )}
                        </button>
                      </td>
                      <td className="py-3 px-3 font-semibold text-slate-800 dark:text-slate-200">
                        {final ? dayLabel(final.day) : 'غير محدد'}
                      </td>
                      <td className="py-3 px-3">
                        <div className="flex flex-col gap-1">
                          {final?.date && (
                            <span className="text-xs font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                              {formatReadableDate(final.date)}
                            </span>
                          )}
                          <input
                            type="date"
                            value={final?.date || ''}
                            onChange={(e) => {
                              const newDate = e.target.value;
                              const base: FinalExam = final ?? {
                                day: dayCodeFromDate(newDate) || 'U',
                                date: newDate,
                                startMin: 480,
                                endMin: 600,
                              };
                              onUpdateSectionFinal(
                                getCourseKey({
                                  code: item.courseCode,
                                  title: item.courseTitle,
                                }),
                                item.section.crn,
                                {
                                  ...base,
                                  day:
                                    base.day || dayCodeFromDate(newDate) || 'U',
                                  date: newDate,
                                }
                              );
                            }}
                            aria-label={`تاريخ الاختبار النهائي لمقرر ${item.courseTitle}`}
                            className="h-8 px-2 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-mono font-medium tabular-nums text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
                          />
                        </div>
                      </td>
                      <td className="py-3 px-3 font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                        {final
                          ? `${formatMinutes(final.startMin)} – ${formatMinutes(
                              final.endMin
                            )}`
                          : '—'}
                      </td>
                      <td className="py-3 px-3 text-xs tabular-nums">
                        {seat ? (
                          <span
                            className={`font-semibold ${
                              seat.remaining === 0
                                ? 'text-rose-600 dark:text-rose-400'
                                : seat.remaining <= 5
                                ? 'text-amber-600 dark:text-amber-400'
                                : 'text-emerald-600 dark:text-emerald-400'
                            }`}
                          >
                            {seat.remaining} / {seat.capacity} مقعد
                          </span>
                        ) : item.section.isClosed ? (
                          <span className="text-rose-600 dark:text-rose-400 font-semibold">
                            مغلقة
                          </span>
                        ) : (
                          <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                            مفتوحة
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
