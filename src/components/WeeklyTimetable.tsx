import React, { useState } from 'react';
import { Copy, Check, Calendar, Clock, AlertTriangle, CalendarPlus } from 'lucide-react';
import type { FinalExam, GeneratedSchedule } from '../types/schedule';
import {
  WEEK_DAYS,
  dayCodeFromDate,
  dayLabel,
  formatMinutes,
  getCourseKey,
  resolveColorClasses,
} from '../utils/scheduleEngine';

interface WeeklyTimetableProps {
  schedule: GeneratedSchedule;
  offDays: string[];
  onUpdateSectionFinal: (
    courseCode: string,
    crn: string,
    finalExam: FinalExam | null
  ) => void;
  onBulkAssignFinalsWeek?: (sundayDateStr: string) => void;
}

const DAY_ORDER: Record<string, number> = {
  S: 0,
  U: 1,
  M: 2,
  T: 3,
  W: 4,
  R: 5,
};

export const WeeklyTimetable: React.FC<WeeklyTimetableProps> = ({
  schedule,
  offDays,
  onUpdateSectionFinal,
  onBulkAssignFinalsWeek,
}) => {
  const [viewMode, setViewMode] = useState<'week' | 'finals'>('week');
  const [copiedCrn, setCopiedCrn] = useState<string | null>(null);
  const [finalsWeekStart, setFinalsWeekStart] = useState('');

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
  const pxPerHour = 60;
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
    const key = f.date?.trim() ? `date:${f.date.trim()}` : f.day ? `day:${f.day}` : '';
    if (key) examDateCounts.set(key, (examDateCounts.get(key) ?? 0) + 1);
  }
  const hasSameDayFinals = Array.from(examDateCounts.values()).some((cnt) => cnt > 1);

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800/80">
          <button
            type="button"
            onClick={() => setViewMode('week')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer ${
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
            className={`px-3 py-1.5 rounded-md text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer ${
              viewMode === 'finals'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>الاختبارات النهائية</span>
          </button>
        </div>

        <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
          <span>أيام الدوام: {schedule.daysUsed.length}</span>
          <span aria-hidden="true">·</span>
          <span>الفراغات: {schedule.totalGapMin} دقيقة</span>
          <span aria-hidden="true">·</span>
          <span>
            {formatMinutes(schedule.earliestStart)} – {formatMinutes(schedule.latestEnd)}
          </span>
        </div>
      </div>

      {viewMode === 'week' ? (
        <div className="overflow-x-auto">
          <div className="min-w-[720px]">
            {/* Day headers */}
            <div className="grid grid-cols-[72px_repeat(5,minmax(0,1fr))] border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60">
              <div className="py-2.5 px-2 text-center text-xs font-semibold text-slate-500 dark:text-slate-400">
                الوقت
              </div>
              {WEEK_DAYS.map((day) => {
                const isOff = offDays.includes(day.code);
                return (
                  <div
                    key={day.code}
                    className={`py-2.5 px-2 text-center text-xs font-bold border-r border-slate-200 dark:border-slate-800 ${
                      isOff
                        ? 'text-slate-400 dark:text-slate-600 bg-slate-100/60 dark:bg-slate-900/40'
                        : 'text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    <span>{day.label}</span>
                    {isOff && <span className="mr-1 font-normal">(أوف)</span>}
                  </div>
                );
              })}
            </div>

            {/* Grid body */}
            <div
              className="grid grid-cols-[72px_repeat(5,minmax(0,1fr))] relative"
              style={{ height: `${gridHeight}px` }}
            >
              {/* Time labels */}
              <div className="relative bg-slate-50/40 dark:bg-slate-950/30">
                {hourMarks.slice(0, -1).map((h, i) => (
                  <div
                    key={h}
                    style={{ top: `${i * pxPerHour}px`, height: `${pxPerHour}px` }}
                    className="absolute inset-x-0 px-2 pt-1 text-[11px] font-mono tabular-nums text-slate-500 dark:text-slate-400 border-b border-slate-100 dark:border-slate-800/70"
                  >
                    {formatMinutes(h * 60)}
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
                        style={{ top: `${i * pxPerHour}px`, height: `${pxPerHour}px` }}
                        className="absolute inset-x-0 border-b border-slate-100 dark:border-slate-800/70 pointer-events-none"
                      />
                    ))}

                    {/* Lecture blocks */}
                    {dayBlocks.map(({ key, item, meeting }) => {
                      const clampedStart = Math.max(meeting.startMin, gridStartMin);
                      const clampedEnd = Math.min(meeting.endMin, gridEndMin);
                      const topPx = ((clampedStart - gridStartMin) / 60) * pxPerHour;
                      const heightPx = Math.max(
                        38,
                        ((clampedEnd - clampedStart) / 60) * pxPerHour
                      );
                      const colors = resolveColorClasses(item.color);

                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => void handleCopyCrn(item.section.crn)}
                          title="اضغط لنسخ الرقم المرجعي للشعبة"
                          style={{
                            top: `${topPx + 1}px`,
                            height: `${heightPx - 2}px`,
                          }}
                          className={`absolute inset-x-1 rounded-lg border ${colors.bg} ${colors.border} ${colors.text} px-2 py-1 text-right overflow-hidden flex flex-col justify-between transition-transform hover:scale-[1.01] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500`}
                        >
                          <div className="flex items-start justify-between gap-1 min-w-0">
                            <span className="text-[11px] font-bold truncate leading-tight">
                              {item.courseTitle}
                            </span>
                            <span className="text-[10px] font-mono tabular-nums opacity-80 shrink-0">
                              {item.section.crn}
                            </span>
                          </div>
                          <div className="flex items-center justify-between gap-1 text-[10px] tabular-nums opacity-85">
                            <span className="truncate">
                              {formatMinutes(meeting.startMin)} –{' '}
                              {formatMinutes(meeting.endMin)}
                            </span>
                            {copiedCrn === item.section.crn ? (
                              <span className="inline-flex items-center gap-0.5 text-emerald-700 dark:text-emerald-300 font-semibold shrink-0">
                                <Check className="w-3 h-3" /> نُسخ
                              </span>
                            ) : item.section.isClosed ? (
                              <span className="text-rose-700 dark:text-rose-300 font-semibold shrink-0">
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
        </div>
      ) : (
        <div className="p-4 space-y-4">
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

          <div className="overflow-x-auto">
            <table className="w-full text-right text-sm border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
                  <th className="py-2.5 px-3 font-semibold">المقرر</th>
                  <th className="py-2.5 px-3 font-semibold">الرقم المرجعي</th>
                  <th className="py-2.5 px-3 font-semibold">اليوم</th>
                  <th className="py-2.5 px-3 font-semibold">التاريخ</th>
                  <th className="py-2.5 px-3 font-semibold">الوقت</th>
                  <th className="py-2.5 px-3 font-semibold">حالة الشعبة</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {sortedFinalItems.map((item) => {
                  const final = item.section.finals[0];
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
                        isRepeatedDay ? 'bg-amber-50/40 dark:bg-amber-950/20' : ''
                      }`}
                    >
                      <td className="py-3 px-3 font-semibold text-slate-900 dark:text-slate-100">
                        <span>{item.courseTitle}</span>
                        <span className="mr-2 text-xs font-mono text-slate-500 dark:text-slate-400">
                          {item.courseCode}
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
                      <td className="py-3 px-3 text-slate-700 dark:text-slate-300">
                        {final ? dayLabel(final.day) : 'غير محدد'}
                      </td>
                      <td className="py-3 px-3">
                        <div className="flex items-center gap-1.5">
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
                            className="h-8 px-2 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-mono tabular-nums text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
                          />
                        </div>
                      </td>
                      <td className="py-3 px-3 font-mono tabular-nums text-slate-700 dark:text-slate-300">
                        {final
                          ? `${formatMinutes(final.startMin)} – ${formatMinutes(
                              final.endMin
                            )}`
                          : '—'}
                      </td>
                      <td className="py-3 px-3 text-xs">
                        {item.section.isClosed ? (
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
