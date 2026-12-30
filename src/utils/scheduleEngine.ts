import type {
  BankCourse,
  BlockedTimeSlot,
  CampusType,
  Course,
  CourseColor,
  DayCode,
  FinalExam,
  GeneratedSchedule,
  GeneratedScheduleItem,
  Meeting,
  ScrapedMeetingInput,
  ScrapedSectionInput,
  Section,
  SortBy,
} from '../types/schedule.ts';

export const CAMPUS_STORAGE_KEY = 'khutta_campus_v1';

export const CAMPUS_LABEL_BY_ID: Record<CampusType, string> = {
  male: 'طلاب',
  female: 'طالبات',
};

export function matchesCampus(section: Pick<Section, 'campus'>, campus: CampusType): boolean {
  return (section.campus ?? 'male') === campus;
}

export function filterCoursesByCampus<T extends BankCourse>(
  courses: T[],
  campus: CampusType,
  keepEmptyCourses = false
): T[] {
  const result: T[] = [];
  for (const course of courses) {
    const filteredSections = course.sections.filter((s) => matchesCampus(s, campus));
    if (filteredSections.length === 0 && !keepEmptyCourses) continue;
    result.push({
      ...course,
      sections: filteredSections,
    });
  }
  return result;
}

export function getCourseKey(course: { code: string; title: string }): string {
  return `${course.code}::${course.title}`;
}

export function normalizeArabicName(input: string): string {
  return input
    .replace(/[\u064B-\u065F\u0670]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/(^|\s)(أ\.?\s*د\.?|د\.?|دكتور|الدكتور|استاذ|الاستاذ|أستاذ|الأستاذ|أ\.?)(?=\s|$)/g, ' ')
    .replace(/[._\-/()]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function instructorMatches(
  sectionInstructor: string | undefined,
  targetInstructor: string | null | undefined
): boolean {
  if (!targetInstructor || !targetInstructor.trim()) return true;
  const normSec = normalizeArabicName(sectionInstructor || '');
  const normTarget = normalizeArabicName(targetInstructor);
  if (!normSec || !normTarget) return false;
  if (normSec === normTarget || normSec.includes(normTarget)) return true;
  const tokens = normTarget.split(' ').filter((t) => t.length >= 2);
  return tokens.length > 0 && tokens.every((t) => normSec.includes(t));
}

export function isSectionExcludedByInstructor(
  sectionInstructor: string | undefined,
  excludedInstructors?: string[]
): boolean {
  if (!excludedInstructors || excludedInstructors.length === 0) return false;
  const cleanSec = sectionInstructor?.trim();
  if (!cleanSec) return false;
  return excludedInstructors.some((ex) => instructorMatches(cleanSec, ex));
}

export function findMatchingInstructorName(
  course: { sections: Section[] },
  query: string
): string | null {
  const normQuery = normalizeArabicName(query);
  if (!normQuery) return null;

  const uniqueInstructors = Array.from(
    new Set(
      course.sections
        .map((s) => s.instructor?.trim() || '')
        .filter((name) => name.length > 0)
    )
  );

  // 1. Exact normalized match
  for (const inst of uniqueInstructors) {
    if (normalizeArabicName(inst) === normQuery) return inst;
  }
  // 2. Substring match
  for (const inst of uniqueInstructors) {
    if (normalizeArabicName(inst).includes(normQuery)) return inst;
  }
  // 3. All-tokens match (e.g. "تميم السلوم" -> "تميم عثمان السلوم")
  const tokens = normQuery.split(' ').filter((t) => t.length >= 2);
  if (tokens.length > 0) {
    for (const inst of uniqueInstructors) {
      const normInst = normalizeArabicName(inst);
      if (tokens.every((t) => normInst.includes(t))) return inst;
    }
  }
  return null;
}

export const WEEK_DAYS: { code: DayCode; label: string; short: string }[] = [
  { code: 'U', label: 'الأحد', short: 'أحد' },
  { code: 'M', label: 'الاثنين', short: 'اثنين' },
  { code: 'T', label: 'الثلاثاء', short: 'ثلاثاء' },
  { code: 'W', label: 'الأربعاء', short: 'أربعاء' },
  { code: 'R', label: 'الخميس', short: 'خميس' },
];

export const DAY_NAME_MAP: Record<string, string> = {
  U: 'الأحد',
  M: 'الاثنين',
  T: 'الثلاثاء',
  W: 'الأربعاء',
  R: 'الخميس',
  F: 'الجمعة',
  S: 'السبت',
};

export const COURSE_PALETTE: CourseColor[] = [
  {
    bg: 'bg-indigo-50 dark:bg-indigo-950/60',
    border: 'border-indigo-500 dark:border-indigo-400',
    text: 'text-indigo-950 dark:text-indigo-100',
    badge: 'bg-indigo-600 dark:bg-indigo-500',
  },
  {
    bg: 'bg-emerald-50 dark:bg-emerald-950/60',
    border: 'border-emerald-500 dark:border-emerald-400',
    text: 'text-emerald-950 dark:text-emerald-100',
    badge: 'bg-emerald-600 dark:bg-emerald-500',
  },
  {
    bg: 'bg-amber-50 dark:bg-amber-950/60',
    border: 'border-amber-500 dark:border-amber-400',
    text: 'text-amber-950 dark:text-amber-100',
    badge: 'bg-amber-500 dark:bg-amber-500',
  },
  {
    bg: 'bg-rose-50 dark:bg-rose-950/60',
    border: 'border-rose-500 dark:border-rose-400',
    text: 'text-rose-950 dark:text-rose-100',
    badge: 'bg-rose-600 dark:bg-rose-500',
  },
  {
    bg: 'bg-sky-50 dark:bg-sky-950/60',
    border: 'border-sky-500 dark:border-sky-400',
    text: 'text-sky-950 dark:text-sky-100',
    badge: 'bg-sky-600 dark:bg-sky-500',
  },
  {
    bg: 'bg-purple-50 dark:bg-purple-950/60',
    border: 'border-purple-500 dark:border-purple-400',
    text: 'text-purple-950 dark:text-purple-100',
    badge: 'bg-purple-600 dark:bg-purple-500',
  },
  {
    bg: 'bg-teal-50 dark:bg-teal-950/60',
    border: 'border-teal-500 dark:border-teal-400',
    text: 'text-teal-950 dark:text-teal-100',
    badge: 'bg-teal-600 dark:bg-teal-500',
  },
  {
    bg: 'bg-orange-50 dark:bg-orange-950/60',
    border: 'border-orange-500 dark:border-orange-400',
    text: 'text-orange-950 dark:text-orange-100',
    badge: 'bg-orange-500 dark:bg-orange-500',
  },
  {
    bg: 'bg-cyan-50 dark:bg-cyan-950/60',
    border: 'border-cyan-500 dark:border-cyan-400',
    text: 'text-cyan-950 dark:text-cyan-100',
    badge: 'bg-cyan-600 dark:bg-cyan-500',
  },
  {
    bg: 'bg-pink-50 dark:bg-pink-950/60',
    border: 'border-pink-500 dark:border-pink-400',
    text: 'text-pink-950 dark:text-pink-100',
    badge: 'bg-pink-600 dark:bg-pink-500',
  },
  {
    bg: 'bg-lime-50 dark:bg-lime-950/60',
    border: 'border-lime-600 dark:border-lime-400',
    text: 'text-lime-950 dark:text-lime-100',
    badge: 'bg-lime-600 dark:bg-lime-500',
  },
  {
    bg: 'bg-violet-50 dark:bg-violet-950/60',
    border: 'border-violet-500 dark:border-violet-400',
    text: 'text-violet-950 dark:text-violet-100',
    badge: 'bg-violet-600 dark:bg-violet-500',
  },
];

// Map both legacy light-only colors and full COURSE_PALETTE entries cleanly
export function resolveColorClasses(color: CourseColor): CourseColor {
  const baseBg = (color?.bg || '').trim().split(/\s+/)[0];
  const map: Record<string, CourseColor> = {
    'bg-indigo-50': COURSE_PALETTE[0],
    'bg-emerald-50': COURSE_PALETTE[1],
    'bg-amber-50': COURSE_PALETTE[2],
    'bg-rose-50': COURSE_PALETTE[3],
    'bg-sky-50': COURSE_PALETTE[4],
    'bg-purple-50': COURSE_PALETTE[5],
    'bg-teal-50': COURSE_PALETTE[6],
    'bg-orange-50': COURSE_PALETTE[7],
    'bg-cyan-50': COURSE_PALETTE[8],
    'bg-pink-50': COURSE_PALETTE[9],
    'bg-lime-50': COURSE_PALETTE[10],
    'bg-violet-50': COURSE_PALETTE[11],
  };
  return map[baseBg] ?? COURSE_PALETTE[0];
}

export function ensureDistinctCourseColors<T extends { color: CourseColor }>(
  list: T[]
): T[] {
  const usedBg = new Set<string>();
  return list.map((item) => {
    const resolved = resolveColorClasses(item.color);
    if (!usedBg.has(resolved.bg)) {
      usedBg.add(resolved.bg);
      return resolved.bg === item.color?.bg ? item : { ...item, color: resolved };
    }
    const nextUnused = COURSE_PALETTE.find((c) => !usedBg.has(c.bg));
    const chosen = nextUnused ?? COURSE_PALETTE[usedBg.size % COURSE_PALETTE.length];
    usedBg.add(chosen.bg);
    return { ...item, color: chosen };
  });
}

export function formatMinutes(totalMin: number): string {
  const h24 = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  const period = h24 >= 12 ? 'م' : 'ص';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${String(m).padStart(2, '0')} ${period}`;
}

export function formatMinutes24(totalMin: number): string {
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

export function dayLabel(code: string): string {
  return DAY_NAME_MAP[code] || code || 'غير محدد';
}

const ARABIC_MONTH_NAMES: Record<number, string> = {
  1: 'يناير',
  2: 'فبراير',
  3: 'مارس',
  4: 'أبريل',
  5: 'مايو',
  6: 'يونيو',
  7: 'يوليو',
  8: 'أغسطس',
  9: 'سبتمبر',
  10: 'أكتوبر',
  11: 'نوفمبر',
  12: 'ديسمبر',
};

export function formatReadableDate(dateStr: string): string {
  if (!dateStr) return '';
  const parts = dateStr.split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => !Number.isFinite(n))) {
    return dateStr;
  }
  const [y, m, d] = parts;
  const monthName = ARABIC_MONTH_NAMES[m];
  return monthName ? `${d} ${monthName} ${y}` : dateStr.replace(/-/g, '/');
}

export function formatShortGregorianDate(dateStr: string): string {
  if (!dateStr) return '';
  const parts = dateStr.split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => !Number.isFinite(n))) {
    return dateStr;
  }
  const [, m, d] = parts;
  const monthName = ARABIC_MONTH_NAMES[m];
  return monthName ? `${d} ${monthName}` : dateStr.replace(/-/g, '/');
}

export function formatHijriDate(dateStr?: string): string {
  if (!dateStr) return '';
  const parts = dateStr.trim().split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => !Number.isFinite(n))) {
    return '';
  }
  const [y, m, d] = parts;
  // Use midday UTC so timezone offsets never shift the calendar day
  const dateObj = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
  if (
    dateObj.getUTCFullYear() !== y ||
    dateObj.getUTCMonth() !== m - 1 ||
    dateObj.getUTCDate() !== d
  ) {
    return '';
  }
  const locales = [
    'ar-SA-u-ca-islamic-umalqura-nu-latn',
    'ar-SA-u-ca-islamic-nu-latn',
  ];
  for (const locale of locales) {
    try {
      const formatter = new Intl.DateTimeFormat(locale, {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        timeZone: 'UTC',
      });
      const formatted = formatter.format(dateObj);
      if (formatted) {
        return formatted.includes('هـ') ? formatted : `${formatted} هـ`;
      }
    } catch {
      // try next fallback locale
    }
  }
  return '';
}

export function getDaysUntilExam(
  dateStr?: string,
  referenceDate: Date = new Date()
): number | null {
  if (!dateStr) return null;
  const parts = dateStr.trim().split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => !Number.isFinite(n))) {
    return null;
  }
  const [y, m, d] = parts;
  const examDay = new Date(y, m - 1, d);
  if (
    examDay.getFullYear() !== y ||
    examDay.getMonth() !== m - 1 ||
    examDay.getDate() !== d
  ) {
    return null;
  }
  const today = new Date(
    referenceDate.getFullYear(),
    referenceDate.getMonth(),
    referenceDate.getDate()
  );
  const diffMs = examDay.getTime() - today.getTime();
  return Math.round(diffMs / (1000 * 60 * 60 * 24));
}

export function formatDaysRemaining(days: number | null): string {
  if (days === null) return 'التاريخ غير محدد';
  if (days === 0) return 'اليوم';
  if (days === 1) return 'متبقي يوم واحد (غداً)';
  if (days === 2) return 'متبقي يومان';
  if (days >= 3 && days <= 10) return `متبقي ${days} أيام`;
  if (days > 10) return `متبقي ${days} يوماً`;
  const ago = Math.abs(days);
  if (ago === 1) return 'انتهى قبل يوم';
  if (ago === 2) return 'انتهى قبل يومين';
  if (ago <= 10) return `انتهى قبل ${ago} أيام`;
  return `انتهى قبل ${ago} يوماً`;
}

export interface SeatInfo {
  remaining: number;
  capacity: number;
}

export function parseSeatInfo(status: string, isClosed?: boolean): SeatInfo | null {
  if (!status) return null;
  const arabicMatch = status.match(/(\d+)\s+من\s+(\d+)/);
  if (arabicMatch) {
    const remaining = Number(arabicMatch[1]);
    const capacity = Number(arabicMatch[2]);
    if (Number.isFinite(remaining) && Number.isFinite(capacity) && capacity > 0) {
      return {
        remaining: isClosed ? 0 : remaining,
        capacity,
      };
    }
  }
  const slashMatch = status.match(/(\d+)\s*\/\s*(\d+)/);
  if (slashMatch) {
    const remaining = Number(slashMatch[1]);
    const capacity = Number(slashMatch[2]);
    if (Number.isFinite(remaining) && Number.isFinite(capacity) && capacity > 0) {
      return {
        remaining: isClosed ? 0 : remaining,
        capacity,
      };
    }
  }
  return null;
}

export function getCourseSeatSummary(sections: Section[]): {
  remainingTotal: number;
  capacityTotal: number;
  hasSeatData: boolean;
} {
  let remainingTotal = 0;
  let capacityTotal = 0;
  let hasSeatData = false;

  for (const sec of sections) {
    const parsed = parseSeatInfo(sec.status, sec.isClosed);
    if (parsed) {
      hasSeatData = true;
      remainingTotal += parsed.remaining;
      capacityTotal += parsed.capacity;
    }
  }

  return { remainingTotal, capacityTotal, hasSeatData };
}

export function formatCompactMeetings(meetings: Meeting[]): string {
  if (meetings.length === 0) return 'بدون محاضرات حضورية';
  const groups = new Map<string, { days: string[]; startMin: number; endMin: number }>();
  for (const m of meetings) {
    const key = `${m.startMin}-${m.endMin}`;
    const existing = groups.get(key);
    if (existing) {
      if (!existing.days.includes(m.day)) existing.days.push(m.day);
    } else {
      groups.set(key, { days: [m.day], startMin: m.startMin, endMin: m.endMin });
    }
  }
  return Array.from(groups.values())
    .map(
      (g) =>
        `${g.days.map((d) => dayLabel(d)).join('، ')} ${formatMinutes(
          g.startMin
        )}–${formatMinutes(g.endMin)}`
    )
    .join(' · ');
}

export function getCompatibleAlternativeSections(
  course: Course,
  currentCrn: string,
  schedule: GeneratedSchedule,
  options: {
    offDays: string[];
    minTime: number;
    maxTime: number;
    excludeClosed: boolean;
    preventSameDayExams: boolean;
    blockedTimes?: BlockedTimeSlot[];
    excludedInstructors?: string[];
  }
): Section[] {
  const targetKey = getCourseKey(course);
  const otherItems = schedule.items.filter(
    (item) =>
      getCourseKey({ code: item.courseCode, title: item.courseTitle }) !==
      targetKey
  );

  return course.sections.filter((sec) => {
    if (sec.crn === currentCrn) return false;
    if (course.excludedCrns.includes(sec.crn)) return false;
    if (
      course.preferredInstructor &&
      !instructorMatches(sec.instructor, course.preferredInstructor)
    ) {
      return false;
    }
    if (
      isSectionExcludedByInstructor(sec.instructor, options.excludedInstructors)
    ) {
      return false;
    }
    if (options.excludeClosed && sec.isClosed) return false;

    for (const m of sec.meetings) {
      if (options.offDays.includes(m.day)) return false;
      if (m.startMin < options.minTime || m.endMin > options.maxTime) {
        return false;
      }
    }
    if (meetingsHitBlockedTimes(sec.meetings, options.blockedTimes)) {
      return false;
    }

    for (const other of otherItems) {
      if (meetingsConflict(sec.meetings, other.section.meetings)) return false;
      if (
        finalsConflict(
          sec.finals,
          other.section.finals,
          options.preventSameDayExams
        )
      ) {
        return false;
      }
    }

    return true;
  });
}

export function meetingsConflict(a: Meeting[], b: Meeting[]): boolean {
  for (const m1 of a) {
    for (const m2 of b) {
      if (m1.day === m2.day && m1.startMin < m2.endMin && m2.startMin < m1.endMin) {
        return true;
      }
    }
  }
  return false;
}

export function dayCodeFromDate(dateStr: string): string {
  if (!dateStr) return '';
  const parts = dateStr.split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => !Number.isFinite(n))) return '';
  const d = new Date(parts[0], parts[1] - 1, parts[2]);
  const jsDay = d.getDay(); // 0=Sun..6=Sat
  const map: Record<number, string> = {
    0: 'U',
    1: 'M',
    2: 'T',
    3: 'W',
    4: 'R',
    6: 'S',
  };
  return map[jsDay] || '';
}

export function finalsConflict(
  a: FinalExam[],
  b: FinalExam[],
  preventSameDayExams: boolean
): boolean {
  for (const f1 of a) {
    for (const f2 of b) {
      const d1 = f1.date?.trim();
      const d2 = f2.date?.trim();
      const sameDate =
        d1 && d2 ? d1 === d2 : Boolean(f1.day && f2.day && f1.day === f2.day);

      if (!sameDate) continue;

      if (preventSameDayExams) {
        return true;
      }

      if (f1.startMin < f2.endMin && f2.startMin < f1.endMin) {
        return true;
      }
    }
  }
  return false;
}

function computeScheduleMetrics(items: GeneratedScheduleItem[]) {
  const dayBuckets: Record<string, Meeting[]> = {};
  let earliestStart = Infinity;
  let latestEnd = 0;

  for (const item of items) {
    for (const m of item.section.meetings) {
      if (!dayBuckets[m.day]) dayBuckets[m.day] = [];
      dayBuckets[m.day].push(m);
      if (m.startMin < earliestStart) earliestStart = m.startMin;
      if (m.endMin > latestEnd) latestEnd = m.endMin;
    }
  }

  let totalGapMin = 0;
  const daysUsed = Object.keys(dayBuckets) as DayCode[];

  for (const day of daysUsed) {
    const sorted = [...dayBuckets[day]].sort((x, y) => x.startMin - y.startMin);
    for (let i = 1; i < sorted.length; i++) {
      const gap = sorted[i].startMin - sorted[i - 1].endMin;
      if (gap > 0) totalGapMin += gap;
    }
  }

  return {
    daysUsed,
    earliestStart: earliestStart === Infinity ? 480 : earliestStart,
    latestEnd: latestEnd === 0 ? 720 : latestEnd,
    totalGapMin,
  };
}

export function meetingsHitBlockedTimes(
  meetings: Meeting[],
  blockedTimes?: BlockedTimeSlot[]
): boolean {
  if (!blockedTimes || blockedTimes.length === 0) return false;
  for (const b of blockedTimes) {
    if (!b.enabled || b.days.length === 0 || b.endMin <= b.startMin) continue;
    for (const m of meetings) {
      if (!b.days.includes(m.day as DayCode)) continue;
      if (m.startMin < b.endMin && b.startMin < m.endMin) return true;
    }
  }
  return false;
}

export interface GenerateOptions {
  offDays: string[];
  minTime: number;
  maxTime: number;
  sortBy: SortBy;
  excludeClosed: boolean;
  preventSameDayExams: boolean;
  mergeIdenticalSections?: boolean;
  blockedTimes?: BlockedTimeSlot[];
  excludedInstructors?: string[];
}

export function getSectionTimeSignature(section: Section): string {
  const meetingsSig = [...section.meetings]
    .sort((a, b) => {
      if (a.day !== b.day) return a.day.localeCompare(b.day);
      if (a.startMin !== b.startMin) return a.startMin - b.startMin;
      return a.endMin - b.endMin;
    })
    .map((m) => `${m.day}:${m.startMin}-${m.endMin}`)
    .join(',');

  const finalsSig = [...section.finals]
    .sort((a, b) => {
      const da = a.date?.trim() || '';
      const db = b.date?.trim() || '';
      if (da !== db) return da.localeCompare(db);
      if (a.day !== b.day) return a.day.localeCompare(b.day);
      if (a.startMin !== b.startMin) return a.startMin - b.startMin;
      return a.endMin - b.endMin;
    })
    .map((f) => `${f.date?.trim() || ''}:${f.day}:${f.startMin}-${f.endMin}`)
    .join(',');

  return `M[${meetingsSig}]|F[${finalsSig}]`;
}

function getSectionPreferenceScore(sec: Section, pinnedCrn: string | null): number {
  if (pinnedCrn && sec.crn === pinnedCrn) return Number.MAX_SAFE_INTEGER;
  const openBonus = sec.isClosed ? 0 : 100000;
  const seat = parseSeatInfo(sec.status, sec.isClosed);
  const remaining = seat ? seat.remaining : sec.isClosed ? 0 : 1;
  return openBonus + remaining;
}

export function generateSchedules(
  courses: Course[],
  options: GenerateOptions
): { schedules: GeneratedSchedule[]; truncated: boolean } {
  const enabledCourses = ensureDistinctCourseColors(courses.filter((c) => c.enabled));
  if (enabledCourses.length === 0) {
    return { schedules: [], truncated: false };
  }

  interface CandidateEntry {
    section: Section;
    altCrns: string[];
  }

  const candidateLists: { course: Course; candidates: CandidateEntry[] }[] = [];

  const shouldMerge = options.mergeIdenticalSections ?? true;

  for (const course of enabledCourses) {
    const valid = course.sections.filter((sec) => {
      if (course.pinnedCrn && sec.crn !== course.pinnedCrn) return false;
      if (course.excludedCrns.includes(sec.crn)) return false;
      if (
        course.preferredInstructor &&
        !instructorMatches(sec.instructor, course.preferredInstructor)
      ) {
        return false;
      }
      if (
        isSectionExcludedByInstructor(
          sec.instructor,
          options.excludedInstructors
        )
      ) {
        return false;
      }
      if (options.excludeClosed && sec.isClosed) return false;

      for (const m of sec.meetings) {
        if (options.offDays.includes(m.day)) return false;
        if (m.startMin < options.minTime || m.endMin > options.maxTime) return false;
      }
      if (meetingsHitBlockedTimes(sec.meetings, options.blockedTimes)) {
        return false;
      }
      return true;
    });

    if (valid.length === 0) {
      return { schedules: [], truncated: false };
    }

    let groupedCandidates: CandidateEntry[];

    if (shouldMerge) {
      const signatureGroups = new Map<string, Section[]>();
      for (const sec of valid) {
        const sig = getSectionTimeSignature(sec);
        const list = signatureGroups.get(sig);
        if (list) {
          list.push(sec);
        } else {
          signatureGroups.set(sig, [sec]);
        }
      }

      groupedCandidates = Array.from(signatureGroups.values()).map((group) => {
        if (group.length === 1) {
          return { section: group[0], altCrns: [] };
        }
        // Pick the best representative section (pinned > open with most seats)
        const ranked = [...group].sort(
          (a, b) =>
            getSectionPreferenceScore(b, course.pinnedCrn) -
            getSectionPreferenceScore(a, course.pinnedCrn)
        );
        const [representative, ...others] = ranked;
        return {
          section: representative,
          altCrns: others.map((s) => s.crn),
        };
      });
    } else {
      groupedCandidates = valid.map((sec) => ({ section: sec, altCrns: [] }));
    }

    // Heuristic pre-sorting so backtracking discovers preferred schedules first
    const sortedCandidates = [...groupedCandidates].sort((a, b) => {
      if (options.sortBy === 'early') {
        const maxA = a.section.meetings.reduce((mx, m) => Math.max(mx, m.endMin), 0);
        const maxB = b.section.meetings.reduce((mx, m) => Math.max(mx, m.endMin), 0);
        return maxA - maxB;
      }
      if (options.sortBy === 'late') {
        const minA = a.section.meetings.reduce(
          (mn, m) => Math.min(mn, m.startMin),
          9999
        );
        const minB = b.section.meetings.reduce(
          (mn, m) => Math.min(mn, m.startMin),
          9999
        );
        return minB - minA;
      }
      const daysA = new Set(a.section.meetings.map((m) => m.day)).size;
      const daysB = new Set(b.section.meetings.map((m) => m.day)).size;
      return daysA - daysB;
    });

    candidateLists.push({ course, candidates: sortedCandidates });
  }

  // Order most constrained courses first for faster pruning
  candidateLists.sort((a, b) => a.candidates.length - b.candidates.length);

  const MAX_FOUND = 8000;
  const MAX_VISITS = 80000;
  const rawSolutions: GeneratedScheduleItem[][] = [];
  let truncated = false;
  let visits = 0;

  const chosen: GeneratedScheduleItem[] = [];

  function backtrack(idx: number) {
    visits++;
    if (rawSolutions.length >= MAX_FOUND || visits >= MAX_VISITS) {
      truncated = true;
      return;
    }
    if (idx === candidateLists.length) {
      rawSolutions.push([...chosen]);
      return;
    }

    const { course, candidates } = candidateLists[idx];
    for (const candidate of candidates) {
      const sec = candidate.section;
      let hasConflict = false;
      for (const prev of chosen) {
        if (meetingsConflict(sec.meetings, prev.section.meetings)) {
          hasConflict = true;
          break;
        }
        if (finalsConflict(sec.finals, prev.section.finals, options.preventSameDayExams)) {
          hasConflict = true;
          break;
        }
      }
      if (hasConflict) continue;

      chosen.push({
        courseCode: course.code,
        courseTitle: course.title,
        color: course.color,
        section: sec,
        altCrns: candidate.altCrns.length > 0 ? candidate.altCrns : undefined,
      });
      backtrack(idx + 1);
      chosen.pop();

      if (rawSolutions.length >= MAX_FOUND || visits >= MAX_VISITS) {
        truncated = true;
        return;
      }
    }
  }

  backtrack(0);

  const schedules: GeneratedSchedule[] = rawSolutions.map((items) => {
    const metrics = computeScheduleMetrics(items);
    const id = items
      .map((i) => `${i.courseCode}:${i.courseTitle}:${i.section.crn}`)
      .sort()
      .join('|');
    return {
      id,
      items,
      ...metrics,
    };
  });

  schedules.sort((a, b) => {
    if (options.sortBy === 'early') {
      if (a.latestEnd !== b.latestEnd) return a.latestEnd - b.latestEnd;
      if (a.totalGapMin !== b.totalGapMin) return a.totalGapMin - b.totalGapMin;
      return a.daysUsed.length - b.daysUsed.length;
    }
    if (options.sortBy === 'late') {
      if (a.earliestStart !== b.earliestStart) return b.earliestStart - a.earliestStart;
      if (a.totalGapMin !== b.totalGapMin) return a.totalGapMin - b.totalGapMin;
      return a.daysUsed.length - b.daysUsed.length;
    }
    if (options.sortBy === 'days') {
      if (a.daysUsed.length !== b.daysUsed.length) return a.daysUsed.length - b.daysUsed.length;
      if (a.totalGapMin !== b.totalGapMin) return a.totalGapMin - b.totalGapMin;
      return a.latestEnd - b.latestEnd;
    }
    // compact
    if (a.totalGapMin !== b.totalGapMin) return a.totalGapMin - b.totalGapMin;
    if (a.daysUsed.length !== b.daysUsed.length) return a.daysUsed.length - b.daysUsed.length;
    return a.latestEnd - b.latestEnd;
  });

  return {
    schedules: schedules.slice(0, 300),
    truncated,
  };
}

export function isScheduleCompatible(
  schedule: GeneratedSchedule,
  courses: Course[],
  options: {
    offDays: string[];
    minTime: number;
    maxTime: number;
    excludeClosed: boolean;
    preventSameDayExams: boolean;
    blockedTimes?: BlockedTimeSlot[];
    excludedInstructors?: string[];
  }
): boolean {
  const enabledCourses = courses.filter((c) => c.enabled);
  if (enabledCourses.length !== schedule.items.length) return false;

  const courseByKey = new Map(enabledCourses.map((c) => [getCourseKey(c), c]));

  const resolvedSections: Section[] = [];

  for (let i = 0; i < schedule.items.length; i++) {
    const item = schedule.items[i];
    const key = getCourseKey({ code: item.courseCode, title: item.courseTitle });
    const course = courseByKey.get(key);
    if (!course) return false;

    const liveSection =
      course.sections.find((s) => s.crn === item.section.crn) ?? item.section;

    if (course.pinnedCrn && liveSection.crn !== course.pinnedCrn) return false;
    if (course.excludedCrns.includes(liveSection.crn)) return false;
    if (
      course.preferredInstructor &&
      !instructorMatches(liveSection.instructor, course.preferredInstructor)
    ) {
      return false;
    }
    if (
      isSectionExcludedByInstructor(
        liveSection.instructor,
        options.excludedInstructors
      )
    ) {
      return false;
    }
    if (options.excludeClosed && liveSection.isClosed) return false;

    for (const m of liveSection.meetings) {
      if (options.offDays.includes(m.day)) return false;
      if (m.startMin < options.minTime || m.endMin > options.maxTime) return false;
    }
    if (meetingsHitBlockedTimes(liveSection.meetings, options.blockedTimes)) {
      return false;
    }

    resolvedSections.push(liveSection);
  }

  for (let i = 0; i < resolvedSections.length; i++) {
    for (let j = i + 1; j < resolvedSections.length; j++) {
      if (meetingsConflict(resolvedSections[i].meetings, resolvedSections[j].meetings)) {
        return false;
      }
      if (
        finalsConflict(
          resolvedSections[i].finals,
          resolvedSections[j].finals,
          options.preventSameDayExams
        )
      ) {
        return false;
      }
    }
  }

  return true;
}

export function autoFitCoursesFromBank(
  currentCourses: Course[],
  courseBank: BankCourse[],
  options: GenerateOptions,
  targetTotalEnabled: number
): { nextCourses: Course[]; addedTitles: string[] } {
  const nextCourses: Course[] = currentCourses.map((c) => ({
    ...c,
    sections: [...c.sections],
    excludedCrns: [...c.excludedCrns],
  }));
  const addedTitles: string[] = [];

  const countEnabled = () => nextCourses.filter((c) => c.enabled).length;
  if (countEnabled() >= targetTotalEnabled) {
    return { nextCourses, addedTitles };
  }

  // Ensure current enabled courses are feasible before trying to add more
  if (countEnabled() > 0 && generateSchedules(nextCourses, options).schedules.length === 0) {
    return { nextCourses, addedTitles };
  }

  // 1. Try enabling disabled courses already in sidebar first
  for (const c of nextCourses) {
    if (countEnabled() >= targetTotalEnabled) break;
    if (c.enabled) continue;
    c.enabled = true;
    const res = generateSchedules(nextCourses, {
      ...options,
      mergeIdenticalSections: true,
    });
    if (res.schedules.length > 0) {
      addedTitles.push(c.title);
    } else {
      c.enabled = false;
    }
  }

  if (countEnabled() >= targetTotalEnabled) {
    return { nextCourses, addedTitles };
  }

  // 2. Try compatible courses from courseBank (prefer undergraduate 1xxx-5xxx over 6xxx/7xxx)
  const existingKeys = new Set(nextCourses.map((c) => getCourseKey(c)));
  const existingTitles = new Set(nextCourses.filter((c) => c.enabled).map((c) => c.title));

  const rankedBank = [...courseBank]
    .filter((b) => !existingKeys.has(getCourseKey(b)) && !existingTitles.has(b.title))
    .sort((a, b) => {
      const aGrad = /^[67]\d{3}/.test(a.code) ? 1 : 0;
      const bGrad = /^[67]\d{3}/.test(b.code) ? 1 : 0;
      if (aGrad !== bGrad) return aGrad - bGrad;
      return b.sections.length - a.sections.length;
    });

  for (const bankCourse of rankedBank) {
    if (countEnabled() >= targetTotalEnabled) break;
    const candidate: Course = {
      ...bankCourse,
      sections: [...bankCourse.sections],
      enabled: true,
      expanded: false,
      pinnedCrn: null,
      excludedCrns: [],
      preferredInstructor: null,
    };
    nextCourses.push(candidate);
    const res = generateSchedules(nextCourses, {
      ...options,
      mergeIdenticalSections: true,
    });
    if (res.schedules.length > 0) {
      addedTitles.push(candidate.title);
      existingTitles.add(candidate.title);
    } else {
      nextCourses.pop();
    }
  }

  return { nextCourses, addedTitles };
}

const ARABIC_DAY_TO_CODE: Record<string, string> = {
  'ح': 'U',
  'ن': 'M',
  'ث': 'T',
  'ر': 'W',
  'خ': 'R',
  'س': 'S',
};

const EN_MONTH_TO_NUM: Record<string, string> = {
  january: '01',
  february: '02',
  march: '03',
  april: '04',
  may: '05',
  june: '06',
  july: '07',
  august: '08',
  september: '09',
  october: '10',
  november: '11',
  december: '12',
};

function parseArabicTimeToMinutes(raw: string): number {
  const match = raw
    .trim()
    .match(/^(\d{1,2}):(\d{2})\s*(صباحا|صباحاً|ص|مساء|مساءً|م|AM|PM)?$/i);
  if (!match) return NaN;
  let hours = Number(match[1]);
  const minutes = Number(match[2]);
  const period = match[3] || '';
  if (/مساء|م|PM/i.test(period) && hours < 12) hours += 12;
  if (/صباح|ص|AM/i.test(period) && hours === 12) hours = 0;
  return hours * 60 + minutes;
}

function parseBannerDateToIso(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) return trimmed;
  const match = trimmed.match(/^(\d{1,2})\/([A-Za-z]+)\/(\d{4})$/);
  if (!match) return trimmed;
  const month = EN_MONTH_TO_NUM[match[2].toLowerCase()];
  if (!month) return trimmed;
  return `${match[3]}-${month}-${match[1].padStart(2, '0')}`;
}

export function parseBannerMeetingString(raw: string): ScrapedMeetingInput[] {
  const parts = raw.split('|').map((s) => s.trim());
  if (parts.length < 3) return [];
  const type: 'CLASS' | 'FINAL' = parts[0].toUpperCase() === 'FINAL' ? 'FINAL' : 'CLASS';
  const dayTokens = (parts[1] || '')
    .split(/\s+/)
    .filter(Boolean)
    .map((tok) => ARABIC_DAY_TO_CODE[tok] || tok.toUpperCase());

  const rangeParts = parts[2].split(/\s*-\s*/);
  if (rangeParts.length !== 2) return [];
  const startMin = parseArabicTimeToMinutes(rangeParts[0]);
  const endMin = parseArabicTimeToMinutes(rangeParts[1]);
  if (!Number.isFinite(startMin) || !Number.isFinite(endMin) || endMin <= startMin) {
    return [];
  }

  const date = parts[3] ? parseBannerDateToIso(parts[3]) : undefined;
  const targetDays = dayTokens.length > 0 ? dayTokens : [''];

  return targetDays
    .filter((d) => type === 'FINAL' || Boolean(d))
    .map((day) => ({
      type,
      day,
      date,
      startMin,
      endMin,
    }));
}

/**
 * Merges scraped sections (from Banner scraper, pasted JSON, or Gemini Vision/PDF extraction)
 * into both courseBank and active courses list.
 */
export function mergeScrapedSectionsIntoBank(
  scrapedItems: ScrapedSectionInput[],
  prevBank: BankCourse[],
  prevCourses: Course[],
  addNewCoursesToSchedule = false
): {
  nextBank: BankCourse[];
  nextCourses: Course[];
  addedSectionsCount: number;
  updatedSectionsCount: number;
  addedCoursesCount: number;
  addedToScheduleCount: number;
} {
  const nextBank: BankCourse[] = prevBank.map((c) => ({
    ...c,
    sections: [...c.sections],
  }));
  const nextCourses: Course[] = prevCourses.map((c) => ({
    ...c,
    sections: [...c.sections],
    excludedCrns: [...c.excludedCrns],
  }));

  let addedSectionsCount = 0;
  let updatedSectionsCount = 0;
  let addedCoursesCount = 0;
  let addedToScheduleCount = 0;

  const normalizeTitle = (t: string) =>
    t
      .replace(/\s*(نظري\s*-\s*محاضرة|عملي\s*-\s*تطبيق|تدريب)\s*$/g, '')
      .replace(/\s+/g, ' ')
      .trim();

  const mergeSection = (existing: Section, incoming: Section): Section => ({
    crn: incoming.crn,
    section: incoming.section || existing.section,
    instructor: incoming.instructor || existing.instructor,
    status: incoming.status || existing.status,
    isClosed: incoming.isClosed,
    campus: incoming.campus ?? existing.campus,
    meetings:
      incoming.meetings.length > 0 ? incoming.meetings : existing.meetings,
    finals: incoming.finals.length > 0 ? incoming.finals : existing.finals,
  });

  for (const item of scrapedItems) {
    const code = String(item.course || '').trim();
    const crn = String(item.crn || '').trim();
    if (!code || !crn) continue;

    const title = normalizeTitle(String(item.title || code));
    const status = String(item.status || '').trim();
    const isClosed =
      typeof item.isClosed === 'boolean'
        ? item.isClosed
        : /مغلق|closed|^0\s+من|\s0\s+من/i.test(status);

    const classMeetings: Meeting[] = [];
    const finalExams: FinalExam[] = [];

    const normalizedMeetings: ScrapedMeetingInput[] = [];
    for (const rawM of item.meetings || []) {
      if (typeof rawM === 'string') {
        normalizedMeetings.push(...parseBannerMeetingString(rawM));
      } else if (rawM && typeof rawM === 'object') {
        normalizedMeetings.push(rawM);
      }
    }

    for (const m of normalizedMeetings) {
      const startMin = Number(m.startMin);
      const endMin = Number(m.endMin);
      if (
        !Number.isFinite(startMin) ||
        !Number.isFinite(endMin) ||
        endMin <= startMin
      ) {
        continue;
      }
      const day = String(m.day || '').trim().toUpperCase();
      if (m.type === 'FINAL') {
        finalExams.push({
          day,
          date: String(m.date || '').trim(),
          startMin,
          endMin,
        });
      } else if (day) {
        classMeetings.push({
          day,
          startMin,
          endMin,
        });
      }
    }

    const sectionObj: Section = {
      crn,
      section: String(item.section || '').trim(),
      instructor: String(item.instructor || '').trim(),
      status: status || (isClosed ? 'مغلقة' : 'مفتوحة'),
      isClosed,
      ...(item.campus ? { campus: item.campus } : {}),
      meetings: classMeetings,
      finals: finalExams,
    };

    const incomingCollege = String(item.college || '').trim() || undefined;
    const incomingDepartment = String(item.department || '').trim() || undefined;

    const matchesCourse = (c: { code: string; title: string; sections: Section[] }) =>
      c.code === code &&
      (title === code ||
        normalizeTitle(c.title) === title ||
        c.sections.some((s) => s.crn === crn));

    let bankCourse = nextBank.find(matchesCourse);
    if (!bankCourse) {
      const color = COURSE_PALETTE[nextBank.length % COURSE_PALETTE.length];
      bankCourse = {
        code,
        title,
        sections: [sectionObj],
        color,
        ...(incomingCollege ? { college: incomingCollege } : {}),
        ...(incomingDepartment ? { department: incomingDepartment } : {}),
      };
      nextBank.push(bankCourse);
      addedCoursesCount++;
      addedSectionsCount++;
    } else {
      if (title && (!bankCourse.title || bankCourse.title === bankCourse.code)) {
        bankCourse.title = title;
      }
      if (!bankCourse.college && incomingCollege) {
        bankCourse.college = incomingCollege;
      }
      if (!bankCourse.department && incomingDepartment) {
        bankCourse.department = incomingDepartment;
      }
      const existingIdx = bankCourse.sections.findIndex((s) => s.crn === crn);
      if (existingIdx >= 0) {
        bankCourse.sections[existingIdx] = mergeSection(
          bankCourse.sections[existingIdx],
          sectionObj
        );
        updatedSectionsCount++;
      } else {
        bankCourse.sections.push(sectionObj);
        addedSectionsCount++;
      }
    }

    let activeCourse = nextCourses.find(matchesCourse);
    if (!activeCourse) {
      if (addNewCoursesToSchedule) {
        activeCourse = {
          ...bankCourse,
          sections: [...bankCourse.sections],
          enabled: true,
          expanded: false,
          pinnedCrn: null,
          excludedCrns: [],
        };
        nextCourses.push(activeCourse);
        addedToScheduleCount++;
      }
    } else {
      if (
        title &&
        (!activeCourse.title || activeCourse.title === activeCourse.code)
      ) {
        activeCourse.title = title;
      }
      if (!activeCourse.college && (incomingCollege || bankCourse.college)) {
        activeCourse.college = incomingCollege || bankCourse.college;
      }
      if (
        !activeCourse.department &&
        (incomingDepartment || bankCourse.department)
      ) {
        activeCourse.department = incomingDepartment || bankCourse.department;
      }
      const existingIdx = activeCourse.sections.findIndex((s) => s.crn === crn);
      if (existingIdx >= 0) {
        activeCourse.sections[existingIdx] = mergeSection(
          activeCourse.sections[existingIdx],
          sectionObj
        );
      } else {
        activeCourse.sections.push(sectionObj);
      }
    }
  }

  // Track incoming (updated) sections by normalized instructor name so we can
  // automatically remove that instructor from older conflicting courses.
  const incomingCrns = new Set<string>();
  const incomingByInstructor = new Map<
    string,
    { courseKey: string; meetings: Meeting[] }[]
  >();
  for (const item of scrapedItems) {
    const crn = String(item.crn || '').trim();
    const rawInst = String(item.instructor || '').trim();
    if (!crn) continue;
    incomingCrns.add(crn);
    if (!rawInst) continue;
    const normInst = normalizeArabicName(rawInst);
    if (!normInst) continue;
    const code = String(item.course || '').trim();
    const title = normalizeTitle(String(item.title || code));
    const parsedMeetings: Meeting[] = [];
    for (const rawM of item.meetings || []) {
      const expanded =
        typeof rawM === 'string'
          ? parseBannerMeetingString(rawM)
          : rawM && typeof rawM === 'object'
          ? [rawM]
          : [];
      for (const m of expanded) {
        const startMin = Number(m.startMin);
        const endMin = Number(m.endMin);
        const day = String(m.day || '').trim().toUpperCase();
        if (
          m.type !== 'FINAL' &&
          day &&
          Number.isFinite(startMin) &&
          Number.isFinite(endMin) &&
          endMin > startMin
        ) {
          parsedMeetings.push({ day, startMin, endMin });
        }
      }
    }
    if (parsedMeetings.length === 0) continue;
    const list = incomingByInstructor.get(normInst) ?? [];
    list.push({ courseKey: `${code}::${title}`, meetings: parsedMeetings });
    incomingByInstructor.set(normInst, list);
  }

  const meetingsOverlap = (a: Meeting, b: Meeting) =>
    a.day === b.day && a.startMin < b.endMin && b.startMin < a.endMin;

  const clearConflictingOldInstructors = (
    courseList: { code: string; title: string; sections: Section[] }[]
  ) => {
    for (const course of courseList) {
      const courseKey = `${course.code}::${normalizeTitle(course.title)}`;
      for (let i = 0; i < course.sections.length; i++) {
        const sec = course.sections[i];
        if (incomingCrns.has(sec.crn)) continue;
        const rawInst = (sec.instructor || '').trim();
        if (!rawInst || sec.meetings.length === 0) continue;
        const normInst = normalizeArabicName(rawInst);
        const incomingList = incomingByInstructor.get(normInst);
        if (!incomingList) continue;
        const hasConflictWithNewCourse = incomingList.some(
          (inc) =>
            inc.courseKey !== courseKey &&
            inc.meetings.some((m1) =>
              sec.meetings.some((m2) => meetingsOverlap(m1, m2))
            )
        );
        if (hasConflictWithNewCourse) {
          course.sections[i] = { ...sec, instructor: '' };
        }
      }
    }
  };

  if (incomingByInstructor.size > 0) {
    clearConflictingOldInstructors(nextBank);
    clearConflictingOldInstructors(nextCourses);
  }

  return {
    nextBank,
    nextCourses,
    addedSectionsCount,
    updatedSectionsCount,
    addedCoursesCount,
    addedToScheduleCount,
  };
}

export const BANNER_SCRAPER_SNIPPET = `(() => {
  const rows = [...document.querySelectorAll('table.datadisplaytable tr')];
  const out = [];
  // انسخ مخرجات بانر أو الصق جدول الشعب هنا أو استخدم الاستيراد بالصورة/PDF
  return JSON.stringify({ detectedRows: rows.length, sections: out });
})();`;
