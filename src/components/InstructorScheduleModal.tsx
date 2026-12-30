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
  ImageDown,
  Loader2,
  UserX,
  StickyNote,
  History,
} from 'lucide-react';
import type {
  BankCourse,
  CampusType,
  Course,
  CourseColor,
  DayCode,
  Meeting,
  Section,
} from '../types/schedule';
import {
  COURSE_PALETTE,
  WEEK_DAYS,
  filterCoursesByCampus,
  formatCompactMeetings,
  formatMinutes,
  formatReadableDate,
  getCourseKey,
  isSectionExcludedByInstructor,
  normalizeArabicName,
  parseSeatInfo,
  resolveColorClasses,
} from '../utils/scheduleEngine';
import {
  COLLEGE_LABEL_BY_ID,
  COLLEGES,
  DEPARTMENT_LABEL_BY_ID,
  resolveCourseTaxonomy,
  type CollegeId,
  type DepartmentId,
} from '../data/courseTaxonomy';
import { exportInstructorScheduleToPng } from '../utils/exportInstructorImage';
import { HISTORICAL_COURSE_INSTRUCTORS } from '../data/instructorHistory';
import type { AppThemeId } from '../themes';

interface InstructorScheduleModalProps {
  isOpen: boolean;
  onClose: () => void;
  courseBank: BankCourse[];
  activeCourses: Course[];
  onAddCourse: (bankCourse: BankCourse) => void;
  onPinCourseSection: (bankCourse: BankCourse, crn: string) => void;
  onTogglePinCrn: (courseKey: string, crn: string) => void;
  darkMode?: boolean;
  accentTheme?: AppThemeId;
  initialInstructorKey?: string | null;
  onConsumeInitialInstructor?: () => void;
  campus?: CampusType;
  onChangeCampus?: (campus: CampusType) => void;
  excludedInstructors?: string[];
  onToggleExcludeInstructor?: (instructorName: string) => void;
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
  colleges: Set<CollegeId>;
  collegeCounts: Map<CollegeId, number>;
  primaryCollege: CollegeId;
  departments: Set<DepartmentId>;
  days: Set<DayCode>;
  periods: Set<Exclude<PeriodFilter, 'all'>>;
  openSectionsCount: number;
}

const INSTRUCTOR_COLLEGE_STORAGE_KEY = 'khutta_instructor_college_v1';
const INSTRUCTOR_NOTES_STORAGE_KEY = 'khutta_instructor_notes_v1';
type CollegeFilter = 'all' | CollegeId;

function loadInstructorNotes(): Record<string, string> {
  try {
    const raw = localStorage.getItem(INSTRUCTOR_NOTES_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      const out: Record<string, string> = {};
      for (const [k, v] of Object.entries(parsed)) {
        if (typeof v === 'string' && v.trim()) out[k] = v;
      }
      return out;
    }
  } catch {
    // ignore storage errors
  }
  return {};
}

const COLLEGE_ORDER: CollegeId[] = [
  ...COLLEGES.map((c) => c.id),
  'other',
];

function loadSavedInstructorCollege(): CollegeFilter {
  try {
    const saved = localStorage.getItem(INSTRUCTOR_COLLEGE_STORAGE_KEY);
    if (
      saved === 'all' ||
      saved === 'sharia' ||
      saved === 'usul_uddin' ||
      saved === 'quran' ||
      saved === 'arabic' ||
      saved === 'applied' ||
      saved === 'other'
    ) {
      return saved;
    }
  } catch {
    // ignore storage errors
  }
  return 'all';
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
  courseBank: fullCourseBank,
  activeCourses,
  onAddCourse,
  onPinCourseSection,
  onTogglePinCrn,
  darkMode = false,
  accentTheme = 'teal',
  initialInstructorKey = null,
  onConsumeInitialInstructor,
  campus,
  onChangeCampus,
  excludedInstructors = [],
  onToggleExcludeInstructor,
}) => {
  const [search, setSearch] = useState('');
  const [collegeFilter, setCollegeFilter] = useState<CollegeFilter>(() =>
    loadSavedInstructorCollege()
  );
  const [periodFilter, setPeriodFilter] = useState<PeriodFilter>('all');
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const [instructorNotes, setInstructorNotes] = useState<Record<string, string>>(() =>
    loadInstructorNotes()
  );
  const [noteDraft, setNoteDraft] = useState('');
  const [noteSavedToast, setNoteSavedToast] = useState(false);

  const historicalCoursesByInstructor = useMemo(() => {
    const map = new Map<
      string,
      { code: string; title: string; fallCount: number; springCount: number; total: number }[]
    >();
    for (const [courseKey, entries] of Object.entries(HISTORICAL_COURSE_INSTRUCTORS)) {
      const sepIdx = courseKey.indexOf('::');
      const code = sepIdx >= 0 ? courseKey.slice(0, sepIdx) : courseKey;
      const title = sepIdx >= 0 ? courseKey.slice(sepIdx + 2) : courseKey;
      if (!title.trim()) continue;
      for (const entry of entries) {
        const norm = normalizeArabicName(entry.i);
        if (!norm) continue;
        const total = (entry.fc || 0) + (entry.sc || 0);
        if (total <= 0) continue;
        const list = map.get(norm) ?? [];
        const existing = list.find((item) => item.code === code && item.title === title);
        if (existing) {
          existing.fallCount += entry.fc || 0;
          existing.springCount += entry.sc || 0;
          existing.total += total;
        } else {
          list.push({
            code,
            title,
            fallCount: entry.fc || 0,
            springCount: entry.sc || 0,
            total,
          });
        }
        map.set(norm, list);
      }
    }
    for (const list of map.values()) {
      list.sort((a, b) => b.total - a.total || a.title.localeCompare(b.title));
    }
    return map;
  }, []);
  const [mobileShowDetail, setMobileShowDetail] = useState(false);
  const [copiedCrn, setCopiedCrn] = useState<string | null>(null);
  const [isExporting, setIsExporting] = useState(false);
  const [exportState, setExportState] = useState<'idle' | 'done' | 'error'>('idle');

  const handleSelectCollege = (next: CollegeFilter) => {
    setCollegeFilter(next);
    try {
      localStorage.setItem(INSTRUCTOR_COLLEGE_STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  };

  const activeByKey = useMemo(() => {
    const map = new Map<string, Course>();
    for (const c of activeCourses) {
      map.set(getCourseKey(c), c);
    }
    return map;
  }, [activeCourses]);

  const courseBank = useMemo(
    () => (campus ? filterCoursesByCampus(fullCourseBank, campus) : fullCourseBank),
    [fullCourseBank, campus]
  );

  const campusInstructorCounts = useMemo(() => {
    const countUnique = (target: CampusType) => {
      const names = new Set<string>();
      for (const c of fullCourseBank) {
        for (const s of c.sections) {
          if ((s.campus ?? 'male') !== target) continue;
          const n = normalizeArabicName((s.instructor || '').trim());
          if (n) names.add(n);
        }
      }
      return names.size;
    };
    return {
      male: countUnique('male'),
      female: countUnique('female'),
    };
  }, [fullCourseBank]);

  const instructors = useMemo<InstructorRecord[]>(() => {
    const map = new Map<string, InstructorRecord>();

    for (const course of courseBank) {
      const courseKey = getCourseKey(course);
      const tax = resolveCourseTaxonomy(course);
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
            colleges: new Set(),
            collegeCounts: new Map(),
            primaryCollege: tax.college,
            departments: new Set(),
            days: new Set(),
            periods: new Set(),
            openSectionsCount: 0,
          };
          map.set(normName, rec);
        }

        rec.colleges.add(tax.college);
        rec.collegeCounts.set(
          tax.college,
          (rec.collegeCounts.get(tax.college) || 0) + 1
        );
        rec.departments.add(tax.department);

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
      let bestCollege: CollegeId = rec.primaryCollege;
      let bestCount = -1;
      for (const [col, count] of rec.collegeCounts) {
        if (count > bestCount) {
          bestCount = count;
          bestCollege = col;
        }
      }
      rec.primaryCollege = bestCollege;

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

  const collegeTabItems = useMemo(() => {
    const counts: Record<CollegeId, number> = {
      sharia: 0,
      usul_uddin: 0,
      quran: 0,
      arabic: 0,
      applied: 0,
      other: 0,
    };
    for (const rec of instructors) {
      counts[rec.primaryCollege]++;
    }
    const tabs: { id: CollegeFilter; label: string; count: number }[] = [
      { id: 'all', label: 'الكل', count: instructors.length },
    ];
    for (const colId of COLLEGE_ORDER) {
      if (counts[colId] > 0) {
        tabs.push({
          id: colId,
          label: COLLEGE_LABEL_BY_ID[colId],
          count: counts[colId],
        });
      }
    }
    return tabs;
  }, [instructors]);

  // If saved college filter has no instructors in the current bank, fall back to 'all'
  useEffect(() => {
    if (
      collegeFilter !== 'all' &&
      !collegeTabItems.some((t) => t.id === collegeFilter)
    ) {
      setCollegeFilter('all');
    }
  }, [collegeFilter, collegeTabItems]);

  const filteredInstructors = useMemo(() => {
    const rawQ = search.trim();
    const normQ = normalizeArabicName(rawQ);
    const lowerQ = rawQ.toLowerCase();

    return instructors.filter((rec) => {
      if (collegeFilter !== 'all' && !rec.colleges.has(collegeFilter)) {
        return false;
      }
      if (periodFilter !== 'all' && !rec.periods.has(periodFilter)) {
        return false;
      }
      if (!rawQ) return true;
      if (normQ && rec.normName.includes(normQ)) return true;
      if (
        normQ &&
        Array.from(rec.colleges).some((col) =>
          normalizeArabicName(COLLEGE_LABEL_BY_ID[col]).includes(normQ)
        )
      ) {
        return true;
      }
      if (
        normQ &&
        Array.from(rec.departments).some((dept) =>
          normalizeArabicName(DEPARTMENT_LABEL_BY_ID[dept]).includes(normQ)
        )
      ) {
        return true;
      }

      return rec.entries.some((entry) => {
        if (entry.course.code.toLowerCase().includes(lowerQ)) return true;
        if (entry.section.crn.includes(rawQ)) return true;
        if (normQ && normalizeArabicName(entry.course.title).includes(normQ)) {
          return true;
        }
        return false;
      });
    });
  }, [instructors, search, collegeFilter, periodFilter]);

  const groupedInstructors = useMemo(() => {
    const groups = new Map<CollegeId, InstructorRecord[]>();
    for (const rec of filteredInstructors) {
      const targetCollege =
        collegeFilter !== 'all' ? collegeFilter : rec.primaryCollege;
      let list = groups.get(targetCollege);
      if (!list) {
        list = [];
        groups.set(targetCollege, list);
      }
      list.push(rec);
    }
    return COLLEGE_ORDER.filter((col) => groups.has(col)).map((col) => ({
      collegeId: col,
      label: COLLEGE_LABEL_BY_ID[col],
      items: groups.get(col)!,
    }));
  }, [filteredInstructors, collegeFilter]);

  useEffect(() => {
    if (!isOpen || !initialInstructorKey) return;
    setSearch('');
    setPeriodFilter('all');
    setCollegeFilter('all');
    setSelectedKey(initialInstructorKey);
    setMobileShowDetail(true);
    onConsumeInitialInstructor?.();
  }, [isOpen, initialInstructorKey, onConsumeInitialInstructor]);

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

  useEffect(() => {
    setNoteDraft(
      selectedInstructor ? instructorNotes[selectedInstructor.normName] ?? '' : ''
    );
    setNoteSavedToast(false);
  }, [selectedInstructor?.normName, instructorNotes]);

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

  const handleExportImage = async () => {
    if (!selectedInstructor || isExporting) return;
    setIsExporting(true);
    setExportState('idle');
    try {
      const deptLabel =
        selectedInstructor.departments.size > 0
          ? Array.from(selectedInstructor.departments)
              .map((d) => DEPARTMENT_LABEL_BY_ID[d])
              .join('، ')
          : undefined;
      const periodLabel =
        periodFilter !== 'all'
          ? PERIOD_TABS.find((t) => t.id === periodFilter)?.label
          : undefined;
      await exportInstructorScheduleToPng({
        instructorName: selectedInstructor.name,
        collegeLabel: COLLEGE_LABEL_BY_ID[selectedInstructor.primaryCollege],
        departmentLabel: deptLabel,
        periodLabel,
        totalCoursesCount: selectedInstructor.courseKeys.size,
        totalSectionsCount: selectedInstructor.entries.length,
        openSectionsCount: selectedInstructor.openSectionsCount,
        teachingDaysCount: selectedInstructor.days.size,
        entries: visibleEntries,
        colorByCourseKey: courseColorMap,
        darkMode,
        accentTheme,
      });
      setExportState('done');
      setTimeout(() => setExportState('idle'), 2200);
    } catch {
      setExportState('error');
      setTimeout(() => setExportState('idle'), 2600);
    } finally {
      setIsExporting(false);
    }
  };

  if (!isOpen) return null;

  const totalHours = scheduleBounds.endHour - scheduleBounds.startHour;
  const pxPerHour = 58;
  const gridHeight = totalHours * pxPerHour;
  const gridStartMin = scheduleBounds.startHour * 60;
  const gridEndMin = scheduleBounds.endHour * 60;
  const hourMarks = Array.from(
    { length: totalHours + 1 },
    (_, idx) => scheduleBounds.startHour + idx
  );

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex bg-white dark:bg-slate-900"
      role="dialog"
      aria-modal="true"
      aria-labelledby="instructor-modal-title"
    >
      <div className="w-full h-dvh pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] bg-white dark:bg-slate-900 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-4 sm:px-6 py-3 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 shrink-0">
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

        {/* Search, College & Period Filters (shown in directory card grid view) */}
        {!mobileShowDetail && (
        <div className="px-4 sm:px-6 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 space-y-2.5 shrink-0">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
            {campus && onChangeCampus && (
              <div
                role="group"
                aria-label="اختيار الفرع"
                className="h-10 p-1 rounded-lg bg-slate-200/80 dark:bg-slate-800 inline-flex items-center shrink-0 tabular-nums"
              >
                {(
                  [
                    { id: 'male' as const, label: 'الطلاب', count: campusInstructorCounts.male },
                    { id: 'female' as const, label: 'الطالبات', count: campusInstructorCounts.female },
                  ]
                ).map((opt) => {
                  const active = campus === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        onChangeCampus(opt.id);
                        setSelectedKey(null);
                        setMobileShowDetail(false);
                      }}
                      className={`flex-1 sm:flex-none h-8 px-3 rounded-md text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                        active
                          ? 'bg-teal-700 text-white shadow-xs'
                          : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      {opt.label} ({opt.count})
                    </button>
                  );
                })}
              </div>
            )}

            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="ابحث باسم المحاضر، الكلية أو القسم، رمز أو اسم المقرر، أو رقم الشعبة..."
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

          {collegeTabItems.length > 2 && (
            <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-200/70 dark:bg-slate-800/80 overflow-x-auto max-w-full tabular-nums">
              {collegeTabItems.map((tab) => {
                const active = collegeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleSelectCollege(tab.id)}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      active
                        ? 'bg-white dark:bg-slate-900 text-teal-800 dark:text-teal-300 shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                    }`}
                  >
                    {tab.label} ({tab.count})
                  </button>
                );
              })}
            </div>
          )}
        </div>
        )}

        {/* Directory Card Grid / Full-Screen Detail Body */}
        <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
          {/* Instructor Directory Card Grid */}
          {!mobileShowDetail && (
          <div className="flex-1 flex flex-col min-h-0 bg-slate-50/50 dark:bg-slate-950/30">
            <div className="px-4 sm:px-6 py-2 border-b border-slate-200/70 dark:border-slate-800/80 bg-white/80 dark:bg-slate-900/60 flex items-center justify-between gap-2 text-[11px] font-semibold text-slate-500 dark:text-slate-400 shrink-0 tabular-nums">
              <span>النتائج: {filteredInstructors.length} محاضر</span>
              <span>اضغط على أي بطاقة لعرض الجدول الأسبوعي</span>
            </div>

            {filteredInstructors.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center p-6 text-center text-xs text-slate-500 dark:text-slate-400 space-y-2">
                <Users className="w-8 h-8 text-slate-300 dark:text-slate-700" />
                <p>لا يوجد محاضر يطابق البحث أو الكلية أو الفترة المحددة.</p>
                {(search || periodFilter !== 'all' || collegeFilter !== 'all') && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearch('');
                      setPeriodFilter('all');
                      handleSelectCollege('all');
                    }}
                    className="text-teal-700 dark:text-teal-400 font-semibold hover:underline cursor-pointer"
                  >
                    إعادة ضبط البحث والفلاتر
                  </button>
                )}
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto px-3 sm:px-6 py-4 space-y-6">
                {groupedInstructors.map((group) => (
                  <section key={group.collegeId} className="space-y-3">
                    {collegeFilter === 'all' && (
                      <div className="sticky top-0 z-10 -mx-3 sm:-mx-6 px-3 sm:px-6 py-2 bg-slate-100/95 dark:bg-slate-900/95 backdrop-blur-xs border-y border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-2 text-xs font-bold text-slate-800 dark:text-slate-200">
                        <span className="truncate">{group.label}</span>
                        <span className="tabular-nums text-slate-500 dark:text-slate-400 shrink-0">
                          {group.items.length} محاضر
                        </span>
                      </div>
                    )}
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2.5 sm:gap-3">
                      {group.items.map((inst) => {
                        const isSelected = inst.key === selectedInstructor?.key;
                        const daysList = WEEK_DAYS.filter((d) =>
                          inst.days.has(d.code)
                        )
                          .map((d) => d.short)
                          .join('، ');
                        const deptSummary = Array.from(inst.departments)
                          .map((d) => DEPARTMENT_LABEL_BY_ID[d])
                          .slice(0, 2)
                          .join('، ');

                        return (
                          <button
                            key={inst.key}
                            type="button"
                            onClick={() => {
                              setSelectedKey(inst.key);
                              setMobileShowDetail(true);
                            }}
                            className={`group rounded-xl border p-3.5 text-right flex flex-col justify-between gap-3 transition-all duration-150 cursor-pointer hover:-translate-y-0.5 ${
                              isSelected
                                ? 'bg-teal-50/70 dark:bg-teal-950/40 border-teal-500/80 dark:border-teal-500/70'
                                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-teal-400 dark:hover:border-teal-600'
                            }`}
                          >
                            <div className="space-y-1.5 min-w-0">
                              <div className="flex items-start justify-between gap-1.5">
                                <div className="text-sm font-bold text-slate-900 dark:text-slate-100 group-hover:text-teal-800 dark:group-hover:text-teal-300 leading-snug line-clamp-2 transition-colors min-w-0">
                                  {inst.name}
                                </div>
                                {Boolean(instructorNotes[inst.normName]?.trim()) && (
                                  <StickyNote
                                    aria-label="توجد ملاحظة خاصة"
                                    className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5"
                                  />
                                )}
                              </div>
                              {isSectionExcludedByInstructor(inst.name, excludedInstructors) && (
                                <div className="text-[11px] font-semibold text-rose-600 dark:text-rose-400">
                                  مستبعد من التوليد
                                </div>
                              )}
                              {deptSummary && (
                                <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                                  {deptSummary}
                                </div>
                              )}
                            </div>

                            <div className="space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-800/80">
                              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-slate-600 dark:text-slate-400 tabular-nums">
                                <span>{inst.courseKeys.size} مقررات</span>
                                <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>
                                <span>{inst.entries.length} شعب</span>
                              </div>
                              <div className="flex items-center justify-between gap-1.5 text-[11px]">
                                {inst.openSectionsCount > 0 ? (
                                  <span className="text-emerald-700 dark:text-emerald-400 font-semibold tabular-nums whitespace-nowrap">
                                    {inst.openSectionsCount} مفتوحة
                                  </span>
                                ) : (
                                  <span className="text-slate-400 dark:text-slate-500 font-medium whitespace-nowrap">
                                    مغلقة
                                  </span>
                                )}
                                {daysList && (
                                  <span className="text-slate-400 dark:text-slate-500 truncate text-[10.5px]">
                                    {daysList}
                                  </span>
                                )}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </section>
                ))}
              </div>
            )}
          </div>
          )}

          {/* Full-Screen Instructor Detail & Weekly Grid */}
          {mobileShowDetail && (
          <section className="flex-1 flex flex-col min-w-0 min-h-0 overflow-hidden bg-slate-50/40 dark:bg-slate-950/30">
            {!selectedInstructor ? (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-sm text-slate-500 dark:text-slate-400 space-y-3">
                <CalendarDays className="w-9 h-9 text-slate-300 dark:text-slate-700" />
                <p>اختر محاضراً لعرض جدوله الأسبوعي وشعبه.</p>
                <button
                  type="button"
                  onClick={() => setMobileShowDetail(false)}
                  className="text-xs font-bold text-teal-700 dark:text-teal-400 hover:underline cursor-pointer"
                >
                  العودة إلى قائمة المحاضرين
                </button>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto p-2.5 sm:p-5 space-y-3.5 sm:space-y-5">
                {/* Back button to directory card grid */}
                <button
                  type="button"
                  onClick={() => setMobileShowDetail(false)}
                  className="inline-flex items-center gap-1.5 h-8 px-2.5 -mr-1 rounded-lg text-xs font-semibold text-teal-700 dark:text-teal-400 hover:bg-teal-50 dark:hover:bg-teal-950/50 transition-colors cursor-pointer"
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
                    <div className="text-[11px] font-medium text-teal-800 dark:text-teal-300 truncate">
                      {COLLEGE_LABEL_BY_ID[selectedInstructor.primaryCollege]}
                      {selectedInstructor.departments.size > 0 &&
                        ` · ${Array.from(selectedInstructor.departments)
                          .map((d) => DEPARTMENT_LABEL_BY_ID[d])
                          .join('، ')}`}
                    </div>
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
                  <div className="flex flex-wrap items-center gap-2 self-start sm:self-center shrink-0">
                    <div className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200/80 dark:border-emerald-800/70 rounded-lg px-2.5 py-1.5 whitespace-nowrap tabular-nums">
                      {selectedInstructor.openSectionsCount} شعبة مفتوحة من{' '}
                      {selectedInstructor.entries.length}
                    </div>
                    {onToggleExcludeInstructor && (() => {
                      const excluded = isSectionExcludedByInstructor(
                        selectedInstructor.name,
                        excludedInstructors
                      );
                      return (
                        <button
                          type="button"
                          onClick={() => onToggleExcludeInstructor(selectedInstructor.name)}
                          className={`h-8 px-3 rounded-lg border text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer ${
                            excluded
                              ? 'border-rose-400 dark:border-rose-700 bg-rose-100 dark:bg-rose-900/60 text-rose-800 dark:text-rose-200 hover:bg-rose-200/80 dark:hover:bg-rose-900/80'
                              : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-rose-300 hover:text-rose-700 dark:hover:text-rose-300'
                          }`}
                        >
                          <UserX className="w-3.5 h-3.5" />
                          <span>
                            {excluded ? 'مستبعد · إلغاء' : 'استبعاد من الجداول'}
                          </span>
                        </button>
                      );
                    })()}
                    <button
                      type="button"
                      onClick={handleExportImage}
                      disabled={isExporting}
                      className="h-8 px-3 rounded-lg bg-teal-700 hover:bg-teal-800 disabled:opacity-60 text-white text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer"
                    >
                      {isExporting ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          <span>جارٍ التجهيز...</span>
                        </>
                      ) : exportState === 'done' ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>تم حفظ الصورة</span>
                        </>
                      ) : exportState === 'error' ? (
                        <span>تعذر الحفظ</span>
                      ) : (
                        <>
                          <ImageDown className="w-3.5 h-3.5" />
                          <span>حفظ صورة</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Private Device-Only Note & Previous Semesters History */}
                {(() => {
                  const normKey = selectedInstructor.normName;
                  const savedNote = instructorNotes[normKey] ?? '';
                  const historyRows = historicalCoursesByInstructor.get(normKey) ?? [];
                  const handleSaveNote = (val: string) => {
                    const trimmed = val.trim();
                    setInstructorNotes((prev) => {
                      const next = { ...prev };
                      if (trimmed) next[normKey] = val;
                      else delete next[normKey];
                      try {
                        localStorage.setItem(INSTRUCTOR_NOTES_STORAGE_KEY, JSON.stringify(next));
                      } catch {
                        // ignore storage quota errors
                      }
                      return next;
                    });
                    setNoteSavedToast(true);
                    setTimeout(() => setNoteSavedToast(false), 1600);
                  };

                  return (
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                      <div className="md:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-slate-100">
                            <History className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400" />
                            <span>سجل التدريس السابق (آخر فصلين)</span>
                          </span>
                          <span className="text-[11px] text-slate-400 dark:text-slate-500 tabular-nums">
                            {historyRows.length > 0 ? `${historyRows.length} مقرر` : 'لا يوجد سجل'}
                          </span>
                        </div>
                        {historyRows.length === 0 ? (
                          <p className="text-[11.5px] text-slate-500 dark:text-slate-400 leading-relaxed">
                            لا توجد بيانات مسجلة لهذا المحاضر في الفصلين الماضيين.
                          </p>
                        ) : (
                          <div className="flex flex-wrap gap-x-3 gap-y-1.5 text-xs">
                            {historyRows.slice(0, 10).map((row) => (
                              <span
                                key={`${row.code}::${row.title}`}
                                className="text-slate-700 dark:text-slate-300 tabular-nums"
                              >
                                <span className="font-semibold">{row.title}</span>
                                <span className="text-slate-400 dark:text-slate-500 text-[11px]">
                                  {' '}({row.total})
                                </span>
                              </span>
                            ))}
                            {historyRows.length > 10 && (
                              <span className="text-[11px] text-slate-400">
                                +{historyRows.length - 10} أخرى
                              </span>
                            )}
                          </div>
                        )}
                      </div>

                      <div className="md:col-span-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <label
                            htmlFor="instructor-private-note"
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-slate-100"
                          >
                            <StickyNote className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                            <span>ملاحظتك الخاصة</span>
                          </label>
                          {noteSavedToast ? (
                            <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                              تم الحفظ
                            </span>
                          ) : (
                            <span className="text-[10.5px] text-slate-400 dark:text-slate-500">
                              تُحفظ على جهازك فقط
                            </span>
                          )}
                        </div>
                        <div className="flex items-start gap-2">
                          <textarea
                            id="instructor-private-note"
                            rows={2}
                            maxLength={240}
                            value={noteDraft}
                            onChange={(e) => setNoteDraft(e.target.value)}
                            onBlur={(e) => {
                              if (e.target.value !== savedNote) {
                                handleSaveNote(e.target.value);
                              }
                            }}
                            placeholder="اكتب ملاحظة أو تذكيراً خاصاً بك..."
                            className="flex-1 min-w-0 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/30 resize-none"
                          />
                          {savedNote && (
                            <button
                              type="button"
                              onClick={() => {
                                setNoteDraft('');
                                handleSaveNote('');
                              }}
                              title="حذف الملاحظة"
                              aria-label="حذف الملاحظة الخاصة"
                              className="h-8 px-2 rounded-lg border border-slate-200 dark:border-slate-700 text-[11px] font-semibold text-slate-500 hover:text-rose-600 dark:hover:text-rose-400 cursor-pointer shrink-0"
                            >
                              مسح
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })()}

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
                    <div className="w-full overflow-hidden">
                      <div className="w-full">
                        {/* Day header */}
                        <div className="grid grid-cols-[34px_repeat(5,minmax(0,1fr))] sm:grid-cols-[50px_repeat(5,minmax(0,1fr))] border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50">
                          <div className="h-8" />
                          {WEEK_DAYS.map((day) => (
                            <div
                              key={day.code}
                              className="h-8 border-r border-slate-200 dark:border-slate-800 flex items-center justify-center px-0.5 text-[10px] sm:text-[11px] font-bold text-slate-700 dark:text-slate-200 truncate"
                            >
                              <span className="sm:hidden">{day.short}</span>
                              <span className="hidden sm:inline">{day.label}</span>
                            </div>
                          ))}
                        </div>

                        {/* Grid body */}
                        <div
                          className="grid grid-cols-[34px_repeat(5,minmax(0,1fr))] sm:grid-cols-[50px_repeat(5,minmax(0,1fr))] relative"
                          style={{ height: `${gridHeight}px` }}
                        >
                          {/* Hour labels */}
                          <div className="relative bg-slate-50/40 dark:bg-slate-950/20">
                            {hourMarks.slice(0, -1).map((h, i) => (
                              <div
                                key={h}
                                style={{ top: `${i * pxPerHour}px` }}
                                className="absolute inset-x-0 px-0.5 sm:px-1 text-[9px] sm:text-[10px] font-medium text-slate-500 dark:text-slate-400 text-center tabular-nums leading-none pt-1 whitespace-nowrap"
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
                                        right: `calc(${rightPct}% + 1px)`,
                                        width: `calc(${widthPct}% - 2px)`,
                                      }}
                                      title={`${block.entry.course.title} • ${block.entry.section.crn} • ${formatMinutes(block.meeting.startMin)} - ${formatMinutes(block.meeting.endMin)}${isClosed ? ' (مغلقة)' : ''}`}
                                      className={`absolute rounded-sm sm:rounded-md border px-0.5 sm:px-1.5 py-0.5 sm:py-1 overflow-hidden flex flex-col justify-between ${
                                        colorCls.bg
                                      } ${colorCls.border} ${colorCls.text} ${
                                        isClosed
                                          ? 'border-dashed opacity-75'
                                          : ''
                                      }`}
                                    >
                                      <div className="text-[8.5px] sm:text-[10px] font-bold leading-[1.15] sm:leading-tight line-clamp-2 sm:line-clamp-none sm:truncate break-words">
                                        {block.entry.course.title}
                                      </div>
                                      {!isCompact && (
                                        <>
                                          <div className="sm:hidden text-[7.5px] opacity-85 tabular-nums leading-none truncate">
                                            {formatShortTime(block.meeting.startMin)}
                                          </div>
                                          <div className="hidden sm:flex items-center justify-between gap-1 text-[9px] opacity-85 tabular-nums">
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
                                        </>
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
          )}
        </div>
      </div>
    </div>,
    document.body
  );
};
