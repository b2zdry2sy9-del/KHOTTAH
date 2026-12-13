import React, { useEffect, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Pin,
  PinOff,
  EyeOff,
  Eye,
  Trash2,
  Plus,
  Search,
  Lock,
  CalendarDays,
} from 'lucide-react';
import type {
  BankCourse,
  Course,
  DayCode,
  FinalExam,
  SortBy,
} from '../types/schedule';
import {
  WEEK_DAYS,
  dayCodeFromDate,
  dayLabel,
  formatCompactMeetings,
  formatMinutes,
  formatReadableDate,
  getCourseKey,
  getCourseSeatSummary,
  parseSeatInfo,
  resolveColorClasses,
} from '../utils/scheduleEngine';

interface CourseSidebarProps {
  courseBank: BankCourse[];
  courses: Course[];
  offDays: DayCode[];
  minTime: string;
  maxTime: string;
  sortBy: SortBy;
  excludeClosed: boolean;
  preventSameDayExams: boolean;
  onToggleCourseEnabled: (code: string) => void;
  onToggleCourseExpanded: (code: string) => void;
  onRemoveCourse: (code: string) => void;
  onAddCourseFromBank: (bankCourse: BankCourse) => void;
  onTogglePinCrn: (courseCode: string, crn: string) => void;
  onToggleExcludeCrn: (courseCode: string, crn: string) => void;
  onToggleOffDay: (day: DayCode) => void;
  onChangeMinTime: (val: string) => void;
  onChangeMaxTime: (val: string) => void;
  onChangeSortBy: (val: SortBy) => void;
  onToggleExcludeClosed: () => void;
  onTogglePreventSameDayExams: () => void;
  onOpenBannerImport: () => void;
  onUpdateSectionFinal: (
    courseCode: string,
    crn: string,
    finalExam: FinalExam | null
  ) => void;
  openBankSignal?: number;
}

const TIME_OPTIONS = Array.from({ length: 16 }, (_, idx) => {
  const min = 420 + idx * 60; // 07:00 to 22:00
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
  onToggleCourseEnabled,
  onToggleCourseExpanded,
  onRemoveCourse,
  onAddCourseFromBank,
  onTogglePinCrn,
  onToggleExcludeCrn,
  onToggleOffDay,
  onChangeMinTime,
  onChangeMaxTime,
  onChangeSortBy,
  onToggleExcludeClosed,
  onTogglePreventSameDayExams,
  onOpenBannerImport,
  onUpdateSectionFinal,
  openBankSignal = 0,
}) => {
  const [bankSearch, setBankSearch] = useState('');
  const [showBankPicker, setShowBankPicker] = useState(false);
  const [constraintsOpenMobile, setConstraintsOpenMobile] = useState(true);
  const [editingFinalKey, setEditingFinalKey] = useState<string | null>(null);
  const [draftDate, setDraftDate] = useState('');
  const [draftDay, setDraftDay] = useState('U');

  useEffect(() => {
    if (openBankSignal > 0) {
      setShowBankPicker(true);
    }
  }, [openBankSignal]);

  const addedKeys = new Set(courses.map((c) => getCourseKey(c)));
  const availableFromBank = courseBank.filter(
    (b) =>
      !addedKeys.has(getCourseKey(b)) &&
      (b.title.includes(bankSearch.trim()) ||
        b.code.toLowerCase().includes(bankSearch.trim().toLowerCase()))
  );

  return (
    <aside className="no-print order-2 lg:order-1 w-full lg:w-[368px] shrink-0 space-y-4">
      {/* Constraints & Preferences Card */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            القيود والتفضيلات
          </h2>
          <button
            type="button"
            onClick={() => setConstraintsOpenMobile((v) => !v)}
            className="lg:hidden text-xs font-semibold text-indigo-600 dark:text-indigo-400 inline-flex items-center gap-1 cursor-pointer"
          >
            <span>{constraintsOpenMobile ? 'طي' : 'تعديل القيود'}</span>
            {constraintsOpenMobile ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
          </button>
        </div>

        <div className={`${constraintsOpenMobile ? 'block' : 'hidden lg:block'} space-y-4`}>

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
                      ? 'bg-indigo-600 text-white shadow-xs'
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
              className="w-full h-10 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-medium text-slate-900 dark:text-slate-100 tabular-nums focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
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
              className="w-full h-10 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-medium text-slate-900 dark:text-slate-100 tabular-nums focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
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
            className="w-full h-10 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-medium text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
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
              className="w-4 h-4 accent-indigo-600 rounded cursor-pointer"
            />
          </label>
          <label className="flex items-center justify-between gap-2 cursor-pointer text-xs text-slate-700 dark:text-slate-300">
            <span>منع اختبارين نهائيين في نفس اليوم</span>
            <input
              type="checkbox"
              checked={preventSameDayExams}
              onChange={onTogglePreventSameDayExams}
              className="w-4 h-4 accent-indigo-600 rounded cursor-pointer"
            />
          </label>
        </div>
        </div>
      </div>

      {/* Courses List Card */}
      <div
        id="courses-sidebar-card"
        className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-3 scroll-mt-20"
      >
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            المقررات ({courses.filter((c) => c.enabled).length} مفعّل)
          </h2>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setShowBankPicker((v) => !v)}
              className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>إضافة مقرر</span>
            </button>
            <button
              type="button"
              onClick={onOpenBannerImport}
              className="px-2.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold whitespace-nowrap cursor-pointer"
            >
              استيراد بانر
            </button>
          </div>
        </div>

        {/* Course Bank Picker */}
        {showBankPicker && (
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3 space-y-2.5">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={bankSearch}
                onChange={(e) => setBankSearch(e.target.value)}
                placeholder="ابحث باسم المقرر أو الرمز..."
                className="w-full h-9 pr-8 pl-2.5 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-slate-100 focus:outline-none"
              />
            </div>
            <div className="max-h-44 overflow-y-auto divide-y divide-slate-200 dark:divide-slate-800">
              {availableFromBank.length === 0 ? (
                <div className="py-3 text-center text-xs text-slate-500">
                  كل مقررات المخزن مضافة حالياً أو لا توجد نتائج.
                </div>
              ) : (
                availableFromBank.map((b) => {
                  const bankSeats = getCourseSeatSummary(b.sections);
                  return (
                    <button
                      key={getCourseKey(b)}
                      type="button"
                      onClick={() => {
                        onAddCourseFromBank(b);
                      }}
                      className="w-full py-2 px-1 text-right flex items-center justify-between gap-2 hover:bg-slate-100 dark:hover:bg-slate-900 rounded text-xs cursor-pointer"
                    >
                      <span className="font-semibold text-slate-800 dark:text-slate-200 truncate">
                        {b.title}
                      </span>
                      <span className="font-mono tabular-nums text-slate-500 shrink-0">
                        {b.code} · {b.sections.length} شعبة
                        {bankSeats.hasSeatData
                          ? ` · ${bankSeats.remainingTotal} مقعد`
                          : ''}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </div>
        )}

        {/* Active Courses */}
        {courses.length === 0 ? (
          <div className="rounded-lg border border-dashed border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/40 px-3 py-4 text-center text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            لم تُضف أي مقررات بعد. اضغط على{' '}
            <button
              type="button"
              onClick={() => setShowBankPicker(true)}
              className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
            >
              إضافة مقرر
            </button>{' '}
            أو{' '}
            <button
              type="button"
              onClick={onOpenBannerImport}
              className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
            >
              استيراد بانر
            </button>{' '}
            للبدء.
          </div>
        ) : (
          <div className="space-y-2 max-h-[540px] overflow-y-auto pl-0.5">
          {courses.map((course) => {
            const cKey = getCourseKey(course);
            const colors = resolveColorClasses(course.color);
            const openCount = course.sections.filter((s) => !s.isClosed).length;
            const seatSummary = getCourseSeatSummary(course.sections);
            return (
              <div
                key={cKey}
                className={`rounded-lg border transition-colors ${
                  course.enabled
                    ? 'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60'
                    : 'border-slate-200/60 dark:border-slate-800/50 bg-slate-50/30 dark:bg-slate-950/20 opacity-65'
                }`}
              >
                <div className="flex items-center justify-between gap-2 p-2.5">
                  <div className="flex items-center gap-2 min-w-0">
                    <input
                      type="checkbox"
                      checked={course.enabled}
                      onChange={() => onToggleCourseEnabled(cKey)}
                      aria-label={`تفعيل ${course.title}`}
                      className="w-4 h-4 accent-indigo-600 rounded shrink-0 cursor-pointer"
                    />
                    <div className="min-w-0 space-y-0.5">
                      <div className="text-xs font-bold text-slate-900 dark:text-slate-100 truncate">
                        {course.title}
                      </div>
                      <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                        <span className="font-mono">{course.code}</span>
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
                        <div className="text-[10.5px] text-indigo-600 dark:text-indigo-400 font-semibold tabular-nums">
                          مثبتة: شعبة {course.pinnedCrn}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <span
                      className={`w-2.5 h-2.5 rounded-sm ${colors.badge}`}
                      aria-hidden="true"
                    />
                    <button
                      type="button"
                      onClick={() => onToggleCourseExpanded(cKey)}
                      aria-label="عرض الشعب"
                      className="p-1.5 rounded-md text-slate-500 hover:bg-slate-200/60 dark:hover:bg-slate-800 cursor-pointer"
                    >
                      {course.expanded ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemoveCourse(cKey)}
                      aria-label={`حذف ${course.title}`}
                      className="p-1.5 rounded-md text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-slate-200/60 dark:hover:bg-slate-800 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {course.expanded && (
                  <div className="border-t border-slate-200 dark:border-slate-800 divide-y divide-slate-200/70 dark:divide-slate-800/70 max-h-64 overflow-y-auto px-2.5">
                    {course.sections.map((sec) => {
                      const isPinned = course.pinnedCrn === sec.crn;
                      const isExcluded = course.excludedCrns.includes(sec.crn);
                      const seat = parseSeatInfo(sec.status, sec.isClosed);
                      return (
                        <div
                          key={sec.crn}
                          className={`py-2.5 text-xs space-y-1.5 ${
                            isExcluded ? 'opacity-45' : ''
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-1.5 font-mono tabular-nums font-bold text-slate-900 dark:text-slate-100">
                              <span>{sec.crn}</span>
                              {sec.isClosed ? (
                                <span className="inline-flex items-center gap-0.5 text-[11px] text-rose-600 dark:text-rose-400 font-sans">
                                  <Lock className="w-3 h-3" /> مغلقة
                                </span>
                              ) : seat ? (
                                <span
                                  className={`font-sans text-[11px] font-semibold ${
                                    seat.remaining <= 5
                                      ? 'text-amber-600 dark:text-amber-400'
                                      : 'text-emerald-600 dark:text-emerald-400'
                                  }`}
                                >
                                  · {seat.remaining}/{seat.capacity} مقعد
                                </span>
                              ) : null}
                            </div>
                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => onTogglePinCrn(cKey, sec.crn)}
                                title={isPinned ? 'إلغاء تثبيت الشعبة' : 'تثبيت هذه الشعبة'}
                                className={`p-1 rounded cursor-pointer ${
                                  isPinned
                                    ? 'bg-indigo-100 dark:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300'
                                    : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                                }`}
                              >
                                {isPinned ? (
                                  <PinOff className="w-3.5 h-3.5" />
                                ) : (
                                  <Pin className="w-3.5 h-3.5" />
                                )}
                              </button>
                              <button
                                type="button"
                                onClick={() => onToggleExcludeCrn(cKey, sec.crn)}
                                title={isExcluded ? 'إلغاء الاستبعاد' : 'استبعاد الشعبة'}
                                className={`p-1 rounded cursor-pointer ${
                                  isExcluded
                                    ? 'bg-rose-100 dark:bg-rose-900/60 text-rose-700 dark:text-rose-300'
                                    : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                                }`}
                              >
                                {isExcluded ? (
                                  <Eye className="w-3.5 h-3.5" />
                                ) : (
                                  <EyeOff className="w-3.5 h-3.5" />
                                )}
                              </button>
                            </div>
                          </div>

                          <div className="text-xs font-medium text-slate-800 dark:text-slate-200 tabular-nums leading-relaxed">
                            {formatCompactMeetings(sec.meetings)}
                          </div>
                          <div className="flex items-center justify-between gap-2 text-[11.5px] font-medium text-slate-700 dark:text-slate-300 tabular-nums pt-0.5">
                            <span>
                              {sec.finals.length > 0 ? (
                                <>
                                  فاينل: {dayLabel(sec.finals[0].day)}
                                  {sec.finals[0].date
                                    ? ` · ${formatReadableDate(sec.finals[0].date)}`
                                    : ''}{' '}
                                  · {formatMinutes(sec.finals[0].startMin)}–
                                  {formatMinutes(sec.finals[0].endMin)}
                                </>
                              ) : (
                                'فاينل: غير محدد'
                              )}
                            </span>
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
                              className="inline-flex items-center gap-1 text-indigo-600 dark:text-indigo-400 hover:underline font-sans cursor-pointer"
                            >
                              <CalendarDays className="w-3 h-3" />
                              <span>
                                {sec.finals[0]?.date ? 'تعديل التاريخ' : 'إضافة تاريخ'}
                              </span>
                            </button>
                          </div>

                          {editingFinalKey === `${cKey}:${sec.crn}` && (
                            <div className="mt-1.5 p-2 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 space-y-2">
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
                                  className="h-7 px-1.5 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-[11px] font-mono tabular-nums text-slate-900 dark:text-slate-100"
                                />
                                <select
                                  value={draftDay}
                                  onChange={(e) => setDraftDay(e.target.value)}
                                  aria-label="يوم الاختبار النهائي"
                                  className="h-7 px-1.5 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-[11px] text-slate-900 dark:text-slate-100"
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
                                  className="px-2 py-1 rounded text-[10px] text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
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
                                  className="px-2.5 py-1 rounded bg-indigo-600 hover:bg-indigo-700 text-white text-[10px] font-semibold cursor-pointer"
                                >
                                  حفظ
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
          </div>
        )}
      </div>
    </aside>
  );
};
