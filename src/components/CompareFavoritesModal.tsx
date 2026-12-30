import React, { useEffect, useMemo, useState } from 'react';
import {
  X,
  Columns2,
  AlertTriangle,
  Check,
  CalendarDays,
  Clock,
  User,
} from 'lucide-react';
import type { GeneratedSchedule, GeneratedScheduleItem } from '../types/schedule';
import {
  WEEK_DAYS,
  dayLabel,
  formatCompactMeetings,
  formatMinutes,
  formatReadableDate,
  getCourseKey,
  resolveColorClasses,
} from '../utils/scheduleEngine';

interface CompareFavoritesModalProps {
  isOpen: boolean;
  onClose: () => void;
  favorites: GeneratedSchedule[];
  initialLeftIndex?: number;
  onSelectFavorite: (index: number) => void;
}

interface FinalProximityStats {
  sameDayCount: number;
  consecutiveCount: number;
  totalWithDates: number;
}

function getScheduleLabel(sched: GeneratedSchedule, idx: number): string {
  return sched.label?.trim() || `المفضل ${idx + 1}`;
}

function computeFinalProximity(sched: GeneratedSchedule): FinalProximityStats {
  const dated: { key: string; ms: number }[] = [];
  const seenKeys = new Map<string, number>();

  for (const item of sched.items) {
    const f = item.section.finals[0];
    if (!f) continue;
    const d = f.date?.trim();
    const key = d ? `d:${d}` : f.day ? `w:${f.day}` : '';
    if (key) {
      seenKeys.set(key, (seenKeys.get(key) ?? 0) + 1);
    }
    if (d) {
      const parsed = Date.parse(`${d}T00:00:00Z`);
      if (Number.isFinite(parsed)) {
        dated.push({ key: d, ms: parsed });
      }
    }
  }

  let sameDayCount = 0;
  for (const cnt of seenKeys.values()) {
    if (cnt > 1) sameDayCount += cnt - 1;
  }

  const uniqueMs = Array.from(new Set(dated.map((x) => x.ms))).sort((a, b) => a - b);
  let consecutiveCount = 0;
  const ONE_DAY_MS = 86400000;
  for (let i = 1; i < uniqueMs.length; i++) {
    const diffDays = Math.round((uniqueMs[i] - uniqueMs[i - 1]) / ONE_DAY_MS);
    if (diffDays === 1) consecutiveCount++;
  }

  return {
    sameDayCount,
    consecutiveCount,
    totalWithDates: dated.length,
  };
}

function getOffDaysLabels(sched: GeneratedSchedule): string {
  const used = new Set(sched.daysUsed);
  const off = WEEK_DAYS.filter((d) => !used.has(d.code)).map((d) => d.label);
  return off.length > 0 ? off.join('، ') : 'لا يوجد';
}

export const CompareFavoritesModal: React.FC<CompareFavoritesModalProps> = ({
  isOpen,
  onClose,
  favorites,
  initialLeftIndex = 0,
  onSelectFavorite,
}) => {
  const [leftIdx, setLeftIdx] = useState(() =>
    Math.min(Math.max(0, initialLeftIndex), Math.max(0, favorites.length - 1))
  );
  const [rightIdx, setRightIdx] = useState(() => {
    const base = Math.min(Math.max(0, initialLeftIndex), Math.max(0, favorites.length - 1));
    if (favorites.length < 2) return 0;
    return base === 0 ? 1 : 0;
  });

  useEffect(() => {
    if (!isOpen) return;
    const clampedLeft = Math.min(
      Math.max(0, initialLeftIndex),
      Math.max(0, favorites.length - 1)
    );
    setLeftIdx(clampedLeft);
    if (favorites.length >= 2) {
      setRightIdx(clampedLeft === 0 ? 1 : 0);
    } else {
      setRightIdx(0);
    }
  }, [isOpen, initialLeftIndex, favorites.length]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const left = favorites[leftIdx] ?? favorites[0];
  const right = favorites[rightIdx] ?? favorites[1] ?? favorites[0];

  const leftFinals = useMemo(() => (left ? computeFinalProximity(left) : null), [left]);
  const rightFinals = useMemo(() => (right ? computeFinalProximity(right) : null), [right]);

  const courseRows = useMemo(() => {
    if (!left || !right) return [];
    const map = new Map<
      string,
      {
        key: string;
        code: string;
        title: string;
        color: GeneratedScheduleItem['color'];
        leftItem: GeneratedScheduleItem | null;
        rightItem: GeneratedScheduleItem | null;
      }
    >();

    for (const item of left.items) {
      const key = getCourseKey({ code: item.courseCode, title: item.courseTitle });
      map.set(key, {
        key,
        code: item.courseCode,
        title: item.courseTitle,
        color: item.color,
        leftItem: item,
        rightItem: null,
      });
    }
    for (const item of right.items) {
      const key = getCourseKey({ code: item.courseCode, title: item.courseTitle });
      const existing = map.get(key);
      if (existing) {
        existing.rightItem = item;
      } else {
        map.set(key, {
          key,
          code: item.courseCode,
          title: item.courseTitle,
          color: item.color,
          leftItem: null,
          rightItem: item,
        });
      }
    }

    return Array.from(map.values()).sort((a, b) => a.code.localeCompare(b.code));
  }, [left, right]);

  if (!isOpen || favorites.length < 2 || !left || !right) return null;

  const renderItemCell = (item: GeneratedScheduleItem | null, differs: boolean) => {
    if (!item) {
      return (
        <div className="text-xs text-slate-400 dark:text-slate-500 py-2">
          غير موجود في هذا الجدول
        </div>
      );
    }
    const inst = item.section.instructor?.trim() || 'المحاضر غير محدد';
    const firstFinal = item.section.finals[0];
    return (
      <div className="space-y-1 text-xs">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 tabular-nums">
          <span
            className={`font-mono font-bold ${
              differs
                ? 'text-teal-700 dark:text-teal-300'
                : 'text-slate-800 dark:text-slate-200'
            }`}
          >
            {item.section.crn}
          </span>
          {item.section.section?.trim() && (
            <>
              <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">
                ·
              </span>
              <span className="text-slate-500 dark:text-slate-400">
                شعبة {item.section.section.trim()}
              </span>
            </>
          )}
          {differs && (
            <>
              <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">
                ·
              </span>
              <span className="font-semibold text-amber-700 dark:text-amber-400">
                مختلف
              </span>
            </>
          )}
        </div>
        <div className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
          <User className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <span className="truncate font-medium">{inst}</span>
        </div>
        <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-400 tabular-nums">
          <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <span>
            {item.section.meetings.length > 0
              ? formatCompactMeetings(item.section.meetings)
              : 'بدون وقت ثابت'}
          </span>
        </div>
        {firstFinal && (
          <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 tabular-nums text-[11px]">
            <CalendarDays className="w-3.5 h-3.5 text-amber-600/80 dark:text-amber-400/80 shrink-0" />
            <span>
              {dayLabel(firstFinal.day)}
              {firstFinal.date ? ` · ${formatReadableDate(firstFinal.date)}` : ''}
            </span>
          </div>
        )}
      </div>
    );
  };

  const renderFinalSummary = (stats: FinalProximityStats | null) => {
    if (!stats || stats.totalWithDates === 0) {
      return <span className="text-slate-400 dark:text-slate-500">غير محددة بعد</span>;
    }
    if (stats.sameDayCount > 0) {
      return (
        <span className="inline-flex items-center gap-1 text-amber-700 dark:text-amber-400 font-semibold">
          <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
          <span>{stats.sameDayCount} تداخل في نفس اليوم</span>
        </span>
      );
    }
    if (stats.consecutiveCount > 0) {
      return (
        <span className="text-amber-700 dark:text-amber-400 font-medium tabular-nums">
          دون تداخل · {stats.consecutiveCount}{' '}
          {stats.consecutiveCount === 1 ? 'يومين متتاليين' : 'أيام متتالية'}
        </span>
      );
    }
    return (
      <span className="text-emerald-700 dark:text-emerald-400 font-semibold">
        موزّعة ومريحة
      </span>
    );
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="compare-favorites-title"
      onClick={onClose}
      className="no-print fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-[2px] p-3 sm:p-5 flex items-center justify-center"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-5xl max-h-[92vh] flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden"
      >
        {/* Header */}
        <div className="px-4 sm:px-6 py-3.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-9 h-9 rounded-lg bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800/60 text-amber-700 dark:text-amber-400 flex items-center justify-center shrink-0">
              <Columns2 className="w-4.5 h-4.5" />
            </span>
            <div className="min-w-0">
              <h2
                id="compare-favorites-title"
                className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white truncate"
              >
                مقارنة الجداول المفضلة
              </h2>
              <p className="text-[11.5px] text-slate-500 dark:text-slate-400 truncate">
                قارن الأوقات والفراغات والمحاضرين ومواعيد الاختبارات بين جدولين جنباً إلى جنب
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق نافذة المقارنة"
            className="p-2 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          {/* Selectors Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <div className="space-y-1.5">
              <label
                htmlFor="compare-left-select"
                className="block text-xs font-bold text-slate-700 dark:text-slate-300"
              >
                الجدول الأول
              </label>
              <select
                id="compare-left-select"
                value={leftIdx}
                onChange={(e) => setLeftIdx(Number(e.target.value))}
                className="w-full h-10 px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs sm:text-sm font-semibold text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500/30"
              >
                {favorites.map((fav, idx) => (
                  <option key={fav.id} value={idx}>
                    {getScheduleLabel(fav, idx)} ({fav.items.length} مقررات)
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="compare-right-select"
                className="block text-xs font-bold text-slate-700 dark:text-slate-300"
              >
                الجدول الثاني
              </label>
              <select
                id="compare-right-select"
                value={rightIdx}
                onChange={(e) => setRightIdx(Number(e.target.value))}
                className="w-full h-10 px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs sm:text-sm font-semibold text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500/30"
              >
                {favorites.map((fav, idx) => (
                  <option key={fav.id} value={idx}>
                    {getScheduleLabel(fav, idx)} ({fav.items.length} مقررات)
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Summary Metrics Comparison */}
          <div className="overflow-x-auto border-t border-b border-slate-200 dark:border-slate-800">
            <table className="w-full text-right border-collapse text-xs sm:text-[13px]">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 text-slate-600 dark:text-slate-400">
                  <th className="py-2.5 px-3 font-bold w-32 sm:w-44">وجه المقارنة</th>
                  <th className="py-2.5 px-3 font-bold text-slate-900 dark:text-white">
                    {getScheduleLabel(left, leftIdx)}
                  </th>
                  <th className="py-2.5 px-3 font-bold text-slate-900 dark:text-white">
                    {getScheduleLabel(right, rightIdx)}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80 tabular-nums">
                <tr>
                  <td className="py-2.5 px-3 font-semibold text-slate-500 dark:text-slate-400">
                    أيام الدوام
                  </td>
                  <td className="py-2.5 px-3 text-slate-900 dark:text-slate-100 font-medium">
                    {left.daysUsed.length} أيام
                    {left.daysUsed.length < right.daysUsed.length && (
                      <span className="mr-2 text-emerald-700 dark:text-emerald-400 font-semibold text-[11px]">
                        · أقل
                      </span>
                    )}
                  </td>
                  <td className="py-2.5 px-3 text-slate-900 dark:text-slate-100 font-medium">
                    {right.daysUsed.length} أيام
                    {right.daysUsed.length < left.daysUsed.length && (
                      <span className="mr-2 text-emerald-700 dark:text-emerald-400 font-semibold text-[11px]">
                        · أقل
                      </span>
                    )}
                  </td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-semibold text-slate-500 dark:text-slate-400">
                    أيام الإجازة
                  </td>
                  <td className="py-2.5 px-3 text-slate-800 dark:text-slate-200">
                    {getOffDaysLabels(left)}
                  </td>
                  <td className="py-2.5 px-3 text-slate-800 dark:text-slate-200">
                    {getOffDaysLabels(right)}
                  </td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-semibold text-slate-500 dark:text-slate-400">
                    ساعات اليوم
                  </td>
                  <td className="py-2.5 px-3 text-slate-800 dark:text-slate-200">
                    {formatMinutes(left.earliestStart)} – {formatMinutes(left.latestEnd)}
                  </td>
                  <td className="py-2.5 px-3 text-slate-800 dark:text-slate-200">
                    {formatMinutes(right.earliestStart)} – {formatMinutes(right.latestEnd)}
                  </td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-semibold text-slate-500 dark:text-slate-400">
                    إجمالي الفراغات
                  </td>
                  <td className="py-2.5 px-3 font-medium text-slate-900 dark:text-slate-100">
                    {left.totalGapMin} دقيقة
                    {left.totalGapMin < right.totalGapMin && (
                      <span className="mr-2 text-emerald-700 dark:text-emerald-400 font-semibold text-[11px]">
                        · أفضل
                      </span>
                    )}
                  </td>
                  <td className="py-2.5 px-3 font-medium text-slate-900 dark:text-slate-100">
                    {right.totalGapMin} دقيقة
                    {right.totalGapMin < left.totalGapMin && (
                      <span className="mr-2 text-emerald-700 dark:text-emerald-400 font-semibold text-[11px]">
                        · أفضل
                      </span>
                    )}
                  </td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-semibold text-slate-500 dark:text-slate-400">
                    الاختبارات النهائية
                  </td>
                  <td className="py-2.5 px-3">{renderFinalSummary(leftFinals)}</td>
                  <td className="py-2.5 px-3">{renderFinalSummary(rightFinals)}</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Courses & Instructors Diff */}
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">
                مقارنة المقررات والشعب والمحاضرين ({courseRows.length})
              </h3>
            </div>

            <div className="divide-y divide-slate-200 dark:divide-slate-800 border-t border-b border-slate-200 dark:border-slate-800">
              {courseRows.map((row) => {
                const differs =
                  !row.leftItem ||
                  !row.rightItem ||
                  row.leftItem.section.crn !== row.rightItem.section.crn;
                const colors = resolveColorClasses(row.color);

                return (
                  <div
                    key={row.key}
                    className={`py-3 px-2 grid grid-cols-1 sm:grid-cols-12 gap-3 items-start ${
                      differs ? 'bg-amber-50/40 dark:bg-amber-950/15' : ''
                    }`}
                  >
                    <div className="sm:col-span-4 space-y-1 min-w-0">
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          className={`w-2.5 h-2.5 rounded-xs shrink-0 ${colors.badge}`}
                          aria-hidden="true"
                        />
                        <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">
                          {row.title}
                        </span>
                      </div>
                      <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                        {row.code}
                      </div>
                    </div>

                    <div className="sm:col-span-4 sm:border-r sm:border-slate-200/80 sm:dark:border-slate-800/80 sm:pr-3 min-w-0">
                      <div className="sm:hidden text-[11px] font-bold text-slate-400 mb-1">
                        {getScheduleLabel(left, leftIdx)}
                      </div>
                      {renderItemCell(row.leftItem, differs)}
                    </div>

                    <div className="sm:col-span-4 sm:border-r sm:border-slate-200/80 sm:dark:border-slate-800/80 sm:pr-3 min-w-0">
                      <div className="sm:hidden text-[11px] font-bold text-slate-400 mb-1">
                        {getScheduleLabel(right, rightIdx)}
                      </div>
                      {renderItemCell(row.rightItem, differs)}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-4 sm:px-6 py-3.5 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 grid grid-cols-2 gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              onSelectFavorite(leftIdx);
              onClose();
            }}
            className="h-10 px-3 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors"
          >
            <Check className="w-4 h-4 shrink-0" />
            <span className="truncate">عرض: {getScheduleLabel(left, leftIdx)}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onSelectFavorite(rightIdx);
              onClose();
            }}
            className="h-10 px-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-900 dark:text-slate-100 text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors"
          >
            <Check className="w-4 h-4 shrink-0" />
            <span className="truncate">عرض: {getScheduleLabel(right, rightIdx)}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
