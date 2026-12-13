import type {
  BankCourse,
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
} from '../types/schedule';

export function getCourseKey(course: { code: string; title: string }): string {
  return `${course.code}::${course.title}`;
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
];

// Map legacy light-only colors in DEFAULT_COURSE_BANK to dual-theme safe classes at render time
export function resolveColorClasses(color: CourseColor): CourseColor {
  const map: Record<string, CourseColor> = {
    'bg-indigo-50': COURSE_PALETTE[0],
    'bg-emerald-50': COURSE_PALETTE[1],
    'bg-amber-50': COURSE_PALETTE[2],
    'bg-rose-50': COURSE_PALETTE[3],
    'bg-sky-50': COURSE_PALETTE[4],
    'bg-purple-50': COURSE_PALETTE[5],
    'bg-teal-50': COURSE_PALETTE[6],
    'bg-orange-50': COURSE_PALETTE[7],
  };
  return map[color.bg] ?? COURSE_PALETTE[0];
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
    if (options.excludeClosed && sec.isClosed) return false;

    for (const m of sec.meetings) {
      if (options.offDays.includes(m.day)) return false;
      if (m.startMin < options.minTime || m.endMin > options.maxTime) {
        return false;
      }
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

export interface GenerateOptions {
  offDays: string[];
  minTime: number;
  maxTime: number;
  sortBy: SortBy;
  excludeClosed: boolean;
  preventSameDayExams: boolean;
}

export function generateSchedules(
  courses: Course[],
  options: GenerateOptions
): { schedules: GeneratedSchedule[]; truncated: boolean } {
  const enabledCourses = courses.filter((c) => c.enabled);
  if (enabledCourses.length === 0) {
    return { schedules: [], truncated: false };
  }

  const candidateLists: { course: Course; sections: Section[] }[] = [];

  for (const course of enabledCourses) {
    const valid = course.sections.filter((sec) => {
      if (course.pinnedCrn && sec.crn !== course.pinnedCrn) return false;
      if (course.excludedCrns.includes(sec.crn)) return false;
      if (options.excludeClosed && sec.isClosed) return false;

      for (const m of sec.meetings) {
        if (options.offDays.includes(m.day)) return false;
        if (m.startMin < options.minTime || m.endMin > options.maxTime) return false;
      }
      return true;
    });

    if (valid.length === 0) {
      return { schedules: [], truncated: false };
    }

    // Heuristic pre-sorting so backtracking discovers preferred schedules first
    const sortedValid = [...valid].sort((a, b) => {
      if (options.sortBy === 'early') {
        const maxA = a.meetings.reduce((mx, m) => Math.max(mx, m.endMin), 0);
        const maxB = b.meetings.reduce((mx, m) => Math.max(mx, m.endMin), 0);
        return maxA - maxB;
      }
      if (options.sortBy === 'late') {
        const minA = a.meetings.reduce((mn, m) => Math.min(mn, m.startMin), 9999);
        const minB = b.meetings.reduce((mn, m) => Math.min(mn, m.startMin), 9999);
        return minB - minA;
      }
      const daysA = new Set(a.meetings.map((m) => m.day)).size;
      const daysB = new Set(b.meetings.map((m) => m.day)).size;
      return daysA - daysB;
    });

    candidateLists.push({ course, sections: sortedValid });
  }

  // Order most constrained courses first for faster pruning
  candidateLists.sort((a, b) => a.sections.length - b.sections.length);

  const MAX_FOUND = 2500;
  const rawSolutions: GeneratedScheduleItem[][] = [];
  let truncated = false;

  const chosen: GeneratedScheduleItem[] = [];

  function backtrack(idx: number) {
    if (rawSolutions.length >= MAX_FOUND) {
      truncated = true;
      return;
    }
    if (idx === candidateLists.length) {
      rawSolutions.push([...chosen]);
      return;
    }

    const { course, sections } = candidateLists[idx];
    for (const sec of sections) {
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
      });
      backtrack(idx + 1);
      chosen.pop();

      if (rawSolutions.length >= MAX_FOUND) {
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
  autoEnableNewCourses = true
): {
  nextBank: BankCourse[];
  nextCourses: Course[];
  addedSectionsCount: number;
  updatedSectionsCount: number;
  addedCoursesCount: number;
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

  const normalizeTitle = (t: string) => t.replace(/\s+/g, ' ').trim();

  const mergeSection = (existing: Section, incoming: Section): Section => ({
    crn: incoming.crn,
    section: incoming.section || existing.section,
    instructor: incoming.instructor || existing.instructor,
    status: incoming.status || existing.status,
    isClosed: incoming.isClosed,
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
      meetings: classMeetings,
      finals: finalExams,
    };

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
      };
      nextBank.push(bankCourse);
      addedCoursesCount++;
      addedSectionsCount++;
    } else {
      if (title && (!bankCourse.title || bankCourse.title === bankCourse.code)) {
        bankCourse.title = title;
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
      activeCourse = {
        ...bankCourse,
        sections: [...bankCourse.sections],
        enabled: autoEnableNewCourses,
        expanded: false,
        pinnedCrn: null,
        excludedCrns: [],
      };
      nextCourses.push(activeCourse);
    } else {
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

  return {
    nextBank,
    nextCourses,
    addedSectionsCount,
    updatedSectionsCount,
    addedCoursesCount,
  };
}

export const BANNER_SCRAPER_SNIPPET = `(() => {
  const rows = [...document.querySelectorAll('table.datadisplaytable tr')];
  const out = [];
  // انسخ مخرجات بانر أو الصق جدول الشعب هنا أو استخدم الاستيراد بالصورة/PDF
  console.log('Rows detected:', rows.length);
  return JSON.stringify(out);
})();`;
