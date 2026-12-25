import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Search,
  X,
  Users,
  CalendarDays,
  BookOpen,
  Clock,
  Pin,
  Plus,
  Check,
  ChevronRight,
  Lock,
  Copy,
} from 'lucide-react';
import type {
  BankCourse,
  Course,
  CourseColor,
  DayCode,
  Meeting,
  Section,
} from '../types/schedule';
import {
  COURSE_PALETTE,
  WEEK_DAYS,
  formatCompactMeetings,
  formatMinutes,
  formatReadableDate,
  getCourseKey,
  normalizeArabicName,
  parseSeatInfo,
  resolveColorClasses,
} from '../utils/scheduleEngine';

interface InstructorScheduleModalProps {
  isOpen: boolean;
  onClose: () => void;
  courseBank: BankCourse[];
  activeCourses: Course[];
  onAddCourse: (bankCourse: BankCourse) => void;
  onPinCourseSection: (bankCourse: BankCourse, crn: string) => void;
  onTogglePinCrn: (courseKey: string, crn: string) => void;
}

type PeriodFilter = 'all' | 'morning' | 'afternoon' | 'evening';

interface InstructorSectionEntry {
  course: BankCourse;
  courseKey: string;
  section: Section;
  periods: Set<Exclude<PeriodFilter, 'all'>>;
}

interface InstructorRecord {
  key: string;
  name: string;
  normName: string;
  entries: InstructorSectionEntry[];
  courseKeys: Set<string>;
  days: Set<DayCode>;
  periods: Set<Exclude<PeriodFilter, 'all'>>;
  openSectionsCount: number;
}

interface PositionedBlock {
  key: string;
  entry: InstructorSectionEntry;
  meeting: Meeting;
  colorKey: CourseColor;
  laneIndex: number;
  laneCount: number;
}

const PERIOD_TABS: { id: PeriodFilter; label: string }[] = [
  { id: 'all', label: 'الكل' },
  { id: 'morning', label: 'صباحي' },
  { id: 'afternoon', label: 'بعد الظهر' },
  { id: 'evening', label: 'مسائي' },
];

function classifyMeetingPeriod(startMin: number): Exclude<PeriodFilter, 'all'> {
  if (startMin < 720) return 'morning';
  if (startMin < 1050) return 'afternoon';
  return 'evening';
}

function formatShortTime(totalMin: number): string {
  const h24 = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${String(m).padStart(2, '0')}`;
}

function formatCompactHour(hour24: number): string {
  const period = hour24 >= 12 ? 'م' : 'ص';
  const h12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  return `${h12} ${period}`;
}

function assignOverlapLanes<T extends { meeting: Meeting }>(
  blocks: T[]
): (T & { laneIndex: number; laneCount: number })[] {
  if (blocks.length === 0) return [];
  const sorted = [...blocks].sort((a, b) => {
    if (a.meeting.startMin !== b.meeting.startMin) {
      return a.meeting.startMin - b.meeting.startMin;
    }
    return a.meeting.endMin - b.meeting.endMin;
  });

  const groups: T[][] = [];
  let currentGroup: T[] = [];
  let currentGroupEnd = -1;

  for (const b of sorted) {
    if (currentGroup.length === 0 || b.meeting.startMin < currentGroupEnd) {
      currentGroup.push(b);
      currentGroupEnd = Math.max(currentGroupEnd, b.meeting.endMin);
    } else {
      groups.push(currentGroup);
      currentGroup = [b];
      currentGroupEnd = b.meeting.endMin;
    }
  }
  if (currentGroup.length > 0) groups.push(currentGroup);

  const result: (T & { laneIndex: number; laneCount: number })[] = [];

  for (const group of groups) {
    const laneEnds: number[] = [];
    const placed: { item: T; lane: number }[] = [];

    for (const item of group) {
      let lane = laneEnds.findIndex((end) => end <= item.meeting.startMin);
      if (lane === -1) {
        lane = laneEnds.length;
        laneEnds.push(item.meeting.endMin);
      } else {
        laneEnds[lane] = item.meeting.endMin;
      }
      placed.push({ item, lane });
    }

    const totalLanes = Math.max(1, laneEnds.length);
    for (const p of placed) {
      result.push({
        ...p.item,
        laneIndex: p.lane,
        laneCount: totalLanes,
      });
    }
  }

  return result;
}

export const InstructorScheduleModal: React.FC<InstructorScheduleModalProps> = ({
  isOpen,
  onClose,
  courseBank,
  activeCourses,
  onAddCourse,
  onPinCourseSection,
  onTogglePinCrn,
}) => {
  const [search, setSearch] = useState('');
  const [periodFilter, setPeriodFilter] = useState<PeriodFilter>('all');
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const [mobileShowDetail, setMobileShowDetail] = useState(false);
  const [copiedCrn, setCopiedCrn] = useState<string | null>(null);

  const activeByKey = useMemo(() => {
    const map = new Map<string, Course>();
    for (const c of activeCourses) {
      map.set(getCourseKey(c), c);
    }
    return map;
  }, [activeCourses]);

  const instructors = useMemo<InstructorRecord[]>(() => {
    const map = new Map<string, InstructorRecord>();

    for (const course of courseBank) {
      const courseKey = getCourseKey(course);
      for (const section of course.sections) {
        const rawName = (section.instructor || '').trim();
        if (!rawName) continue;
        const normName = normalizeArabicName(rawName);
        if (!normName) continue;

        let rec = map.get(normName);
        if (!rec) {
          rec = {
            key: normName,
            name: rawName,
            normName,
            entries: [],
            courseKeys: new Set(),
            days: new Set(),
            periods: new Set(),
            openSectionsCount: 0,
          };
          map.set(normName, rec);
        }

        const entryPeriods = new Set<Exclude<PeriodFilter, 'all'>>();
        for (const m of section.meetings) {
          if (
            m.day === 'U' ||
            m.day === 'M' ||
            m.day === 'T' ||
            m.day === 'W' ||
            m.day === 'R' ||
            m.day === 'S'
          ) {
            rec.days.add(m.day);
          }
          const period = classifyMeetingPeriod(m.startMin);
          rec.periods.add(period);
          entryPeriods.add(period);
        }

        rec.courseKeys.add(courseKey);
        if (!section.isClosed) rec.openSectionsCount++;
        rec.entries.push({
          course,
          courseKey,
          section,
          periods: entryPeriods,
        });
      }
    }

    const list = Array.from(map.values());
    for (const rec of list) {
      rec.entries.sort((a, b) => {
        const codeCmp = a.course.code.localeCompare(b.course.code, 'ar');
        if (codeCmp !== 0) return codeCmp;
        const am = a.section.meetings[0]?.startMin ?? 9999;
        const bm = b.section.meetings[0]?.startMin ?? 9999;
        return am - bm;
      });
    }

    return list.sort((a, b) => {
      if (b.entries.length !== a.entries.length) {
        return b.entries.length - a.entries.length;
      }
      return a.name.localeCompare(b.name, 'ar');
    });
  }, [courseBank]);

  const filteredInstructors = useMemo(() => {
    const rawQ = search.trim();
    const normQ = normalizeArabicName(rawQ);
    const lowerQ = rawQ.toLowerCase();

    return instructors.filter((rec) => {
      if (periodFilter !== 'all' && !rec.periods.has(periodFilter)) {
        return false;
      }
      if (!rawQ) return true;
      if (normQ && rec.normName.includes(normQ)) return true;

      return rec.entries.some((entry) => {
        if (entry.course.code.toLowerCase().includes(lowerQ)) return true;
        if (entry.section.crn.includes(rawQ)) return true;
        if (normQ && normalizeArabicName(entry.course.title).includes(normQ)) {
          return true;
        }
        return false;
      });
    });
  }, [instructors, search, periodFilter]);

  useEffect(() => {
    if (!isOpen) return;
    if (
      selectedKey &&
      filteredInstructors.some((i) => i.key === selectedKey)
    ) {
      return;
    }
    setSelectedKey(filteredInstructors[0]?.key ?? null);
  }, [isOpen, filteredInstructors, selectedKey]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const selectedInstructor = useMemo(
    () =>
      selectedKey
        ? filteredInstructors.find((i) => i.key === selectedKey) ?? null
        : null,
    [filteredInstructors, selectedKey]
  );

  const visibleEntries = useMemo(() => {
    if (!selectedInstructor) return [];
    if (periodFilter === 'all') return selectedInstructor.entries;
    return selectedInstructor.entries.filter((e) =>
      e.periods.has(periodFilter)
    );
  }, [selectedInstructor, periodFilter]);

  const courseColorMap = useMemo(() => {
    const map = new Map<string, CourseColor>();
    if (!selectedInstructor) return map;
    const uniqueKeys = Array.from(selectedInstructor.courseKeys);
    uniqueKeys.forEach((ck, idx) => {
      const existing = activeByKey.get(ck);
      const fromBank = selectedInstructor.entries.find(
        (e) => e.courseKey === ck
      )?.course.color;
      const palettePick = COURSE_PALETTE[idx % COURSE_PALETTE.length];
      map.set(ck, existing?.color ?? fromBank ?? palettePick);
    });
    return map;
  }, [selectedInstructor, activeByKey]);

  const scheduleBounds = useMemo(() => {
    let minStart = 8 * 60;
    let maxEnd = 15 * 60;
    let hasMeetings = false;

    for (const entry of visibleEntries) {
      for (const m of entry.section.meetings) {
        hasMeetings = true;
        if (m.startMin < minStart) minStart = m.startMin;
        if (m.endMin > maxEnd) maxEnd = m.endMin;
      }
    }

    const startHour = Math.max(7, Math.floor(minStart / 60));
    const endHour = Math.min(23, Math.ceil(maxEnd / 60));
    return {
      hasMeetings,
      startHour,
      endHour: Math.max(startHour + 4, endHour),
    };
  }, [visibleEntries]);

  const blocksByDay = useMemo(() => {
    const map = new Map<DayCode, PositionedBlock[]>();
    for (const day of WEEK_DAYS) {
      const raw: Omit<PositionedBlock, 'laneIndex' | 'laneCount'>[] = [];
      for (const entry of visibleEntries) {
        const colorKey =
          courseColorMap.get(entry.courseKey) ?? COURSE_PALETTE[0];
        entry.section.meetings.forEach((meeting, idx) => {
          if (meeting.day !== day.code) return;
          raw.push({
            key: `${entry.courseKey}-${entry.section.crn}-${idx}`,
            entry,
            meeting,
            colorKey,
          });
        });
      }
      map.set(day.code, assignOverlapLanes(raw));
    }
    return map;
  }, [visibleEntries, courseColorMap]);

  const noMeetingEntriesCount = useMemo(
    () => visibleEntries.filter((e) => e.section.meetings.length === 0).length,
    [visibleEntries]
  );

  const handleCopyCrn = async (crn: string) => {
    try {
      await navigator.clipboard.writeText(crn);
      setCopiedCrn(crn);
      setTimeout(() => {
        setCopiedCrn((prev) => (prev === crn ? null : prev));
      }, 1500);
    } catch {
      // ignore clipboard errors gracefully
    }
  };

  if (!isOpen) return null;

  const totalHours = scheduleBounds.endHour - scheduleBounds.startHour;
  const pxPerHour = 48;
  const gridHeight = totalHours * pxPerHour;
  const gridStartMin = scheduleBounds.startHour * 60;
  const gridEndMin = scheduleBounds.endHour * 60;
  const hourMarks = Array.from(
    { length: totalHours + 1 },
    (_, idx) => scheduleBounds.startHour + idx
  );

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center sm:p-4 bg-slate-950/60 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="instructor-modal-title"
    >
      <div className="w-full sm:max-w-5xl h-[92dvh] sm:h-[86vh] max-h-[820px] rounded-t-2xl sm:rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-4 sm:px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-teal-50 dark:bg-teal-950/60 border border-teal-200/80 dark:border-teal-800 flex items-center justify-center shrink-0">
              <Users className="w-4.5 h-4.5 text-teal-700 dark:text-teal-300" />
            </div>
            <div className="min-w-0">
              <h2
                id="instructor-modal-title"
                className="text-base font-bold text-slate-900 dark:text-white truncate"
              >
                جدول المحاضرين
              </h2>
              <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 truncate">
                تصفّح أوقات المحاضرين ({instructors.length} محاضر) وأضف أو ثبّت
                شعبهم مباشرة
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق نافذة جدول المحاضرين"
            className="h-9 w-9 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Search & Period Filters */}
        <div className="px-4 sm:px-5 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 flex flex-col sm:flex-row sm:items-center gap-2.5 shrink-0">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="ابحث باسم المحاضر، رمز أو اسم المقرر، أو رقم الشعبة..."
              className="w-full h-10 pr-9 pl-8 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs sm:text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/30"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                aria-label="مسح البحث"
                className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-1 overflow-x-auto">
            {PERIOD_TABS.map((tab) => {
              const active = periodFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setPeriodFilter(tab.id)}
                  className={`h-9 px-3 rounded-lg text-xs font-semibold whitespace-nowrap border transition-colors cursor-pointer ${
                    active
                      ? 'bg-teal-700 text-white border-teal-700'
                      : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Master / Detail Body */}
        <div className="flex-1 min-h-0 flex flex-col md:flex-row overflow-hidden">
          {/* Instructor Directory List */}
          <aside
            className={`${
              mobileShowDetail ? 'hidden md:flex' : 'flex'
            } flex-col w-full md:w-[300px] lg:w-[330px] md:border-l border-slate-200 dark:border-slate-800 min-h-0 flex-1 md:flex-none`}
          >
            <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-800/80 text-[11px] font-semibold text-slate-500 dark:text-slate-400 shrink-0">
              النتائج: {filteredInstructors.length} محاضر
            </div>

            {filteredInstructors.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center p-6 text-center text-xs text-slate-500 dark:text-slate-400 space-y-2">
                <Users className="w-7 h-7 text-slate-300 dark:text-slate-700" />
                <p>لا يوجد محاضر يطابق البحث أو الفترة المحددة.</p>
                {(search || periodFilter !== 'all') && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearch('');
                      setPeriodFilter('all');
                    }}
                    className="text-teal-700 dark:text-teal-400 font-semibold hover:underline cursor-pointer"
                  >
                    إعادة ضبط البحث والفلاتر
                  </button>
                )}
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/80">
                {filteredInstructors.map((inst) => {
                  const isSelected = inst.key === selectedInstructor?.key;
                  const daysList = WEEK_DAYS.filter((d) =>
                    inst.days.has(d.code)
                  )
                    .map((d) => d.short)
                    .join('، ');

                  return (
                    <button
                      key={inst.key}
                      type="button"
                      onClick={() => {
                        setSelectedKey(inst.key);
                        setMobileShowDetail(true);
                      }}
                      className={`w-full px-4 py-3 text-right transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                        isSelected
                          ? 'bg-teal-50/90 dark:bg-teal-950/50 border-r-[3px] border-teal-700 dark:border-teal-400'
                          : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                      }`}
                    >
                      <div className="min-w-0 space-y-1">
                        <div
                          className={`text-sm font-bold truncate ${
                            isSelected
                              ? 'text-teal-950 dark:text-teal-100'
                              : 'text-slate-900 dark:text-slate-100'
                          }`}
                        >
                          {inst.name}
                        </div>
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                          <span className="tabular-nums">
                            {inst.entries.length} شعب
                          </span>
                          <span className="tabular-nums">
                            {inst.courseKeys.size} مقررات
                          </span>
                          {inst.openSectionsCount > 0 && (
                            <span className="text-emerald-700 dark:text-emerald-400 font-medium tabular-nums">
                              {inst.openSectionsCount} مفتوحة
                            </span>
                          )}
                        </div>
                        {daysList && (
                          <div className="text-[11px] text-slate-400 dark:text-slate-500 truncate">
                            {daysList}
                          </div>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </aside>

          {/* Instructor Detail & Mini Weekly Grid */}
          <section
            className={`${
              mobileShowDetail ? 'flex' : 'hidden md:flex'
            } flex-1 flex-col min-w-0 min-h-0 overflow-hidden bg-slate-50/40 dark:bg-slate-950/30`}
          >
            {!selectedInstructor ? (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-sm text-slate-500 dark:text-slate-400">
                <CalendarDays className="w-9 h-9 text-slate-300 dark:text-slate-700 mb-2" />
                <p>اختر محاضراً من القائمة لعرض جدوله الأسبوعي وشعبه.</p>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-5">
                {/* Back button on mobile */}
                <button
                  type="button"
                  onClick={() => setMobileShowDetail(false)}
                  className="md:hidden inline-flex items-center gap-1 text-xs font-semibold text-teal-700 dark:text-teal-400 cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                  <span>العودة إلى قائمة المحاضرين</span>
                </button>

                {/* Instructor Summary Header */}
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div className="min-w-0 space-y-1">
                    <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white truncate">
                      {selectedInstructor.name}
                    </h3>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600 dark:text-slate-400">
                      <span className="inline-flex items-center gap-1 tabular-nums">
                        <BookOpen className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400" />
                        {selectedInstructor.courseKeys.size} مقررات
                      </span>
                      <span className="inline-flex items-center gap-1 tabular-nums">
                        <Clock className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400" />
                        {selectedInstructor.entries.length} شعب
                      </span>
                      <span className="inline-flex items-center gap-1 tabular-nums">
                        <CalendarDays className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400" />
                        {selectedInstructor.days.size} أيام دوام
                      </span>
                    </div>
                  </div>
                  <div className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200/80 dark:border-emerald-800/70 rounded-lg px-2.5 py-1.5 self-start sm:self-center whitespace-nowrap tabular-nums">
                    {selectedInstructor.openSectionsCount} شعبة مفتوحة من{' '}
                    {selectedInstructor.entries.length}
                  </div>
                </div>

                {/* Mini Weekly Timetable Grid */}
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
                  <div className="px-3.5 py-2.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
                      الجدول الأسبوعي للمحاضر
                      {periodFilter !== 'all' &&
                        ` (${
                          PERIOD_TABS.find((t) => t.id === periodFilter)?.label
                        })`}
                    </span>
                    {noMeetingEntriesCount > 0 && (
                      <span className="text-[11px] text-slate-500 dark:text-slate-400">
                        + {noMeetingEntriesCount} شعبة بدون وقت أسبوعي
                      </span>
                    )}
                  </div>

                  {!scheduleBounds.hasMeetings ? (
                    <div className="p-6 text-center text-xs text-slate-500 dark:text-slate-400">
                      لا توجد محاضرات أسبوعية مجدولة ضمن الفترة المختارة.
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <div className="min-w-[540px]">
                        {/* Day header */}
                        <div className="grid grid-cols-[44px_repeat(5,minmax(0,1fr))] border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50">
                          <div className="h-8" />
                          {WEEK_DAYS.map((day) => (
                            <div
                              key={day.code}
                              className="h-8 border-r border-slate-200 dark:border-slate-800 flex items-center justify-center text-[11px] font-bold text-slate-700 dark:text-slate-200"
                            >
                              {day.label}
                            </div>
                          ))}
                        </div>

                        {/* Grid body */}
                        <div
                          className="grid grid-cols-[44px_repeat(5,minmax(0,1fr))] relative"
                          style={{ height: `${gridHeight}px` }}
                        >
                          {/* Hour labels */}
                          <div className="relative bg-slate-50/40 dark:bg-slate-950/20">
                            {hourMarks.slice(0, -1).map((h, i) => (
                              <div
                                key={h}
                                style={{ top: `${i * pxPerHour}px` }}
                                className="absolute inset-x-0 px-1 text-[10px] font-medium text-slate-500 dark:text-slate-400 text-center tabular-nums leading-none pt-1"
                              >
                                {formatCompactHour(h)}
                              </div>
                            ))}
                          </div>

                          {/* Day columns */}
                          {WEEK_DAYS.map((day) => {
                            const dayBlocks = blocksByDay.get(day.code) ?? [];
                            return (
                              <div
                                key={day.code}
                                className="relative border-r border-slate-200 dark:border-slate-800"
                              >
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

                                {dayBlocks.map((block) => {
                                  const clampedStart = Math.max(
                                    block.meeting.startMin,
                                    gridStartMin
                                  );
                                  const clampedEnd = Math.min(
                                    block.meeting.endMin,
                                    gridEndMin
                                  );
                                  if (clampedEnd <= clampedStart) return null;
                                  const topPx =
                                    ((clampedStart - gridStartMin) / 60) *
                                    pxPerHour;
                                  const heightPx = Math.max(
                                    30,
                                    ((clampedEnd - clampedStart) / 60) *
                                      pxPerHour
                                  );
                                  const widthPct = 100 / block.laneCount;
                                  const rightPct = block.laneIndex * widthPct;
                                  const colorCls = resolveColorClasses(
                                    block.colorKey
                                  );
                                  const isClosed = block.entry.section.isClosed;
                                  const isCompact = heightPx < 44;

                                  return (
                                    <div
                                      key={block.key}
                                      style={{
                                        top: `${topPx + 1}px`,
                                        height: `${heightPx - 2}px`,
                                        right: `calc(${rightPct}% + 2px)`,
                                        width: `calc(${widthPct}% - 4px)`,
                                      }}
                                      title={`${block.entry.course.title} • ${block.entry.section.crn} • ${formatMinutes(block.meeting.startMin)} - ${formatMinutes(block.meeting.endMin)}${isClosed ? ' (مغلقة)' : ''}`}
                                      className={`absolute rounded-md border px-1.5 py-1 overflow-hidden flex flex-col justify-between ${
                                        colorCls.bg
                                      } ${colorCls.border} ${colorCls.text} ${
                                        isClosed
                                          ? 'border-dashed opacity-75'
                                          : ''
                                      }`}
                                    >
                                      <div className="text-[10px] font-bold leading-tight truncate">
                                        {block.entry.course.title}
                                      </div>
                                      {!isCompact && (
                                        <div className="flex items-center justify-between gap-1 text-[9px] opacity-85 tabular-nums">
                                          <span className="truncate">
                                            {formatShortTime(
                                              block.meeting.startMin
                                            )}
                                            -
                                            {formatShortTime(
                                              block.meeting.endMin
                                            )}
                                          </span>
                                          <span className="font-mono shrink-0">
                                            {block.entry.section.crn}
                                          </span>
                                        </div>
                                      )}
                                    </div>
                                  );
                                })}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Section Cards List */}
                <div className="space-y-2.5">
                  <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    الشعب المقررة ({visibleEntries.length})
                  </h4>

                  <div className="space-y-2">
                    {visibleEntries.map((entry) => {
                      const activeCourse = activeByKey.get(entry.courseKey);
                      const isCourseAdded = Boolean(activeCourse);
                      const isPinned =
                        activeCourse?.pinnedCrn === entry.section.crn;
                      const seat = parseSeatInfo(
                        entry.section.status,
                        entry.section.isClosed
                      );
                      const colorCls = resolveColorClasses(
                        courseColorMap.get(entry.courseKey) ?? COURSE_PALETTE[0]
                      );
                      const finalExam = entry.section.finals[0];
                      const compactTime = formatCompactMeetings(
                        entry.section.meetings
                      );

                      return (
                        <div
                          key={`${entry.courseKey}-${entry.section.crn}`}
                          className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
                        >
                          <div className="min-w-0 space-y-1.5">
                            <div className="flex flex-wrap items-center gap-2">
                              <span
                                className={`w-2.5 h-2.5 rounded-full shrink-0 border ${colorCls.bg} ${colorCls.border}`}
                              />
                              <span className="text-sm font-bold text-slate-900 dark:text-white">
                                {entry.course.title}
                              </span>
                              <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                                {entry.course.code}
                              </span>
                              {entry.section.section && (
                                <span className="text-[11px] text-slate-500 dark:text-slate-400">
                                  شعبة {entry.section.section}
                                </span>
                              )}
                            </div>

                            <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-600 dark:text-slate-300">
                              <button
                                type="button"
                                onClick={() => handleCopyCrn(entry.section.crn)}
                                title="نسخ رقم الشعبة"
                                className="inline-flex items-center gap-1 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 px-1.5 py-0.5 font-mono font-bold tabular-nums cursor-pointer"
                              >
                                {copiedCrn === entry.section.crn ? (
                                  <Check className="w-3 h-3 text-emerald-600" />
                                ) : (
                                  <Copy className="w-3 h-3 text-slate-400" />
                                )}
                                <span>{entry.section.crn}</span>
                              </button>

                              {entry.section.isClosed ? (
                                <span className="inline-flex items-center gap-1 rounded-md bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 border border-rose-200/80 dark:border-rose-800/70 px-1.5 py-0.5 font-semibold">
                                  <Lock className="w-3 h-3" />
                                  مغلقة
                                </span>
                              ) : seat ? (
                                <span className="rounded-md bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800/70 px-1.5 py-0.5 font-semibold tabular-nums">
                                  {seat.remaining} / {seat.capacity} متبقي
                                </span>
                              ) : (
                                <span className="rounded-md bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800/70 px-1.5 py-0.5 font-semibold">
                                  مفتوحة
                                </span>
                              )}

                              <span className="text-slate-600 dark:text-slate-400">
                                {compactTime || 'بدون وقت محاضرة أسبوعي'}
                              </span>
                            </div>

                            {finalExam && (
                              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                                الاختبار النهائي:{' '}
                                {finalExam.date
                                  ? `${formatReadableDate(finalExam.date)} • `
                                  : ''}
                                {formatMinutes(finalExam.startMin)} -{' '}
                                {formatMinutes(finalExam.endMin)}
                              </div>
                            )}
                          </div>

                          <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                            {!isCourseAdded && (
                              <button
                                type="button"
                                onClick={() => onAddCourse(entry.course)}
                                className="h-8 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
                              >
                                <Plus className="w-3.5 h-3.5" />
                                <span>إضافة المقرر</span>
                              </button>
                            )}

                            <button
                              type="button"
                              onClick={() => {
                                if (isPinned) {
                                  onTogglePinCrn(
                                    entry.courseKey,
                                    entry.section.crn
                                  );
                                } else {
                                  onPinCourseSection(
                                    entry.course,
                                    entry.section.crn
                                  );
                                }
                              }}
                              className={`h-8 px-3 rounded-lg text-xs font-semibold inline-flex items-center gap-1 whitespace-nowrap transition-colors cursor-pointer ${
                                isPinned
                                  ? 'bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-teal-200 border border-teal-400 dark:border-teal-600'
                                  : 'bg-teal-700 hover:bg-teal-800 text-white'
                              }`}
                            >
                              {isPinned ? (
                                <>
                                  <Check className="w-3.5 h-3.5" />
                                  <span>مثبّتة</span>
                                </>
                              ) : (
                                <>
                                  <Pin className="w-3.5 h-3.5" />
                                  <span>تثبيت الشعبة</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>,
    document.body
  );
};
