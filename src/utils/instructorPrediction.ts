import {
  HISTORICAL_COURSE_INSTRUCTORS,
  HISTORICAL_INSTRUCTOR_META,
  type TimePeriod,
} from '../data/instructorHistory.ts';
import type { BankCourse, Meeting, Section } from '../types/schedule.ts';

export interface InstructorPrediction {
  instructor: string;
  /** Calibrated estimated likelihood (integer percentage, 0..85) */
  percent: number;
  /** Short Arabic explanation chips */
  reasons: string[];
  /** True when the candidate already teaches another section of this exact course in the current term */
  currentlyTeachingCourse: boolean;
  /** Current total assigned sections across the live bank */
  currentLoad: number;
  /** Average historical sections per semester */
  historicalLoad: number;
}

export interface LiveInstructorContext {
  /** Total assigned sections per instructor across the current bank */
  loadByInstructor: Map<string, number>;
  /** All scheduled class meetings per instructor across the current bank */
  meetingsByInstructor: Map<string, Array<{ courseKey: string; crn: string; meeting: Meeting }>>;
  /** Currently assigned sections grouped by courseKey */
  assignedByCourse: Map<string, Array<{ index: number; section: Section }>>;
}

function cleanTitle(t: string): string {
  return (t || '')
    .replace(/نظري\s*-\s*محاضرة/g, '')
    .replace(/عملي\s*-\s*تدريب/g, '')
    .replace(/تدريب\s*ميداني/g, '')
    .replace(/رسالة$/g, '')
    .replace(/الشامل$/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function buildHistoryCourseKey(code: string, title: string): string {
  return `${String(code || '').trim()}::${cleanTitle(title)}`;
}

function parseCapacity(status: string): number | null {
  const m = (status || '').match(/من\s+(\d+)/);
  return m ? Number(m[1]) : null;
}

export function getMeetingPeriod(meetings: Meeting[]): TimePeriod | null {
  if (!meetings || meetings.length === 0) return null;
  const avg = meetings.reduce((sum, m) => sum + m.startMin, 0) / meetings.length;
  if (avg < 12 * 60) return 'morning';
  if (avg < 17 * 60 + 30) return 'afternoon';
  return 'evening';
}

function meetingsOverlap(a: Meeting, b: Meeting): boolean {
  return a.day === b.day && a.startMin < b.endMin && b.startMin < a.endMin;
}

function isSameDayBackToBack(a: Meeting, b: Meeting): boolean {
  if (a.day !== b.day) return false;
  if (meetingsOverlap(a, b)) return false;
  const gapAfterA = b.startMin - a.endMin;
  const gapAfterB = a.startMin - b.endMin;
  return (gapAfterA >= 0 && gapAfterA <= 45) || (gapAfterB >= 0 && gapAfterB <= 45);
}

/**
 * Builds a live lookup of instructor loads, busy slots, and per-course assignments
 * from the current course bank. Used to eliminate time-conflicting candidates and
 * boost underloaded returning instructors or adjacent-block matches.
 */
export function buildLiveInstructorContext(courseBank: BankCourse[]): LiveInstructorContext {
  const loadByInstructor = new Map<string, number>();
  const meetingsByInstructor = new Map<
    string,
    Array<{ courseKey: string; crn: string; meeting: Meeting }>
  >();
  const assignedByCourse = new Map<string, Array<{ index: number; section: Section }>>();

  for (const course of courseBank) {
    const courseKey = buildHistoryCourseKey(course.code, course.title);
    const assignedList: Array<{ index: number; section: Section }> = [];

    course.sections.forEach((sec, index) => {
      const inst = sec.instructor?.trim();
      if (!inst) return;

      assignedList.push({ index, section: sec });
      loadByInstructor.set(inst, (loadByInstructor.get(inst) || 0) + 1);

      let list = meetingsByInstructor.get(inst);
      if (!list) {
        list = [];
        meetingsByInstructor.set(inst, list);
      }
      for (const meeting of sec.meetings) {
        list.push({ courseKey, crn: sec.crn, meeting });
      }
    });

    if (assignedList.length > 0) {
      assignedByCourse.set(courseKey, assignedList);
    }
  }

  return { loadByInstructor, meetingsByInstructor, assignedByCourse };
}

function hasTimeConflict(
  ctx: LiveInstructorContext,
  instructor: string,
  targetMeetings: Meeting[],
  ignoreCourseKey: string,
  ignoreCrn: string
): boolean {
  if (targetMeetings.length === 0) return false;
  const busy = ctx.meetingsByInstructor.get(instructor);
  if (!busy || busy.length === 0) return false;

  for (const b of busy) {
    if (b.courseKey === ignoreCourseKey && b.crn === ignoreCrn) continue;
    for (const t of targetMeetings) {
      if (meetingsOverlap(t, b.meeting)) return true;
    }
  }
  return false;
}

/**
 * Predicts the top likely (unofficial) instructors for an unassigned section,
 * combining the previous two semesters (Fall 2026 & Spring 2026), time-of-day
 * period loyalty, day/capacity patterns, current workload balance, and
 * real-time conflict elimination.
 */
export function predictSectionInstructors(
  courseCode: string,
  courseTitle: string,
  section: Section,
  ctx: LiveInstructorContext,
  sectionIndexInCourse?: number,
  maxResults = 3
): InstructorPrediction[] {
  // Never predict if an official instructor is already assigned.
  if (section.instructor?.trim()) return [];
  // Skip thesis / comprehensive exams or sections with no class pattern & no history.
  if (/^(7191|7210|7211|6291|7291)$/.test(courseCode.trim())) return [];

  const courseKey = buildHistoryCourseKey(courseCode, courseTitle);
  const histEntries = HISTORICAL_COURSE_INSTRUCTORS[courseKey] || [];
  const currentCourseAssigned = ctx.assignedByCourse.get(courseKey) || [];

  // If this course has zero historical data AND zero currently assigned sections, don't guess.
  if (histEntries.length === 0 && currentCourseAssigned.length === 0) {
    return [];
  }

  const targetPeriod = getMeetingPeriod(section.meetings);
  const targetDays = new Set(section.meetings.map((m) => m.day));
  const targetDaysKey = [...targetDays].sort().join('');
  const targetCap = parseCapacity(section.status);

  type RawCandidate = {
    instructor: string;
    score: number;
    reasons: string[];
    currentlyTeachingCourse: boolean;
    currentLoad: number;
    historicalLoad: number;
    strongSignal: boolean;
  };

  const candidatesByName = new Map<string, RawCandidate>();

  const evalAdjacentBlock = (instructor: string): { isBackToBack: boolean; isAdjacentOrder: boolean } => {
    let isBackToBack = false;
    let isAdjacentOrder = false;

    for (const item of currentCourseAssigned) {
      if (item.section.crn === section.crn) continue;
      if (item.section.instructor?.trim() !== instructor) continue;

      if (
        sectionIndexInCourse !== undefined &&
        Math.abs(item.index - sectionIndexInCourse) === 1
      ) {
        isAdjacentOrder = true;
      }

      for (const t of section.meetings) {
        for (const o of item.section.meetings) {
          if (isSameDayBackToBack(t, o)) {
            isBackToBack = true;
            break;
          }
        }
        if (isBackToBack) break;
      }
    }

    return { isBackToBack, isAdjacentOrder };
  };

  // 1. Score all historical same-course candidates
  for (const h of histEntries) {
    const inst = h.i;
    if (hasTimeConflict(ctx, inst, section.meetings, courseKey, section.crn)) {
      continue;
    }

    const meta = HISTORICAL_INSTRUCTOR_META[inst];
    const fLoad = meta?.fl || 0;
    const sLoad = meta?.sl || 0;
    const activeTerms = (fLoad > 0 ? 1 : 0) + (sLoad > 0 ? 1 : 0);
    const historicalLoad = activeTerms > 0 ? (fLoad + sLoad) / activeTerms : 0;
    const currentLoad = ctx.loadByInstructor.get(inst) || 0;

    const reasons: string[] = [];
    let score = 0;
    let strongSignal = false;

    // Same-course continuity (Fall 2026 carried 40.6% pair return vs 24.8% for Spring 2026)
    if (h.fc > 0 && h.sc > 0) {
      score = 4.4;
      reasons.push('درّس الفصلين');
      strongSignal = true;
    } else if (h.fc > 0) {
      score = 3.1;
      reasons.push('درّس الفصل الماضي');
      strongSignal = true;
    } else if (h.sc > 0) {
      score = 1.9;
      reasons.push('درّس قبل سنة');
    }

    // Multi-section familiarity bonus (gentle cap)
    const countFactor = 1 + Math.min(0.32, (h.fc + h.sc - 1) * 0.07);
    score *= countFactor;

    // Period loyalty — strongest measured signal (95.9% F26 / 90.4% S26)
    if (targetPeriod) {
      const matchF = h.fp.includes(targetPeriod);
      const matchS = h.sp.includes(targetPeriod);
      const hasAnyCoursePeriod = h.fp.length > 0 || h.sp.length > 0;
      const matchOverallF = meta?.fp.includes(targetPeriod) || false;
      const matchOverallS = meta?.sp.includes(targetPeriod) || false;

      if (matchF && matchS) {
        score *= 2.4;
        reasons.push('نفس الفترة');
      } else if (matchF) {
        score *= 2.2;
        reasons.push('نفس الفترة');
      } else if (matchS) {
        score *= 1.75;
        reasons.push('نفس الفترة');
      } else if (hasAnyCoursePeriod) {
        if (matchOverallF || matchOverallS) {
          score *= 0.65;
        } else {
          score *= 0.2;
        }
      }
    }

    // Day overlap loyalty (64%–71%)
    if (targetDays.size > 0) {
      const fDaysKey = [...new Set(h.fd)].sort().join('');
      const sDaysKey = [...new Set(h.sd)].sort().join('');
      const overlapF = h.fd.some((d) => targetDays.has(d));
      const overlapS = h.sd.some((d) => targetDays.has(d));

      if ((fDaysKey && fDaysKey === targetDaysKey) || (sDaysKey && sDaysKey === targetDaysKey)) {
        score *= 1.28;
        if (reasons.length < 3) reasons.push('نفس الأيام');
      } else if (overlapF || overlapS) {
        score *= 1.1;
      }
    }

    // Capacity match (55.4% in F26)
    if (targetCap && h.fcap.includes(targetCap)) {
      score *= 1.15;
    }

    // Current workload availability
    if (currentLoad === 0 && historicalLoad > 0) {
      score *= 1.7;
      reasons.push('بدون شعب حالياً');
      if (h.fc > 0 && h.sc > 0) strongSignal = true;
    } else if (historicalLoad > 0 && currentLoad < historicalLoad) {
      score *= 1.25;
    } else if (historicalLoad > 0 && currentLoad >= historicalLoad + 2) {
      score *= 0.35;
    } else if (currentLoad >= 9) {
      score *= 0.3;
    }

    // Check if already teaching an adjacent section of this exact course now
    const adj = evalAdjacentBlock(inst);
    const currentlyTeachingCourse = currentCourseAssigned.some(
      (item) => item.section.instructor?.trim() === inst
    );
    if (adj.isBackToBack) {
      score *= 1.75;
      reasons.unshift('شعبة متتالية له');
      strongSignal = true;
    } else if (adj.isAdjacentOrder) {
      score *= 1.25;
    }

    candidatesByName.set(inst, {
      instructor: inst,
      score,
      reasons: Array.from(new Set(reasons)).slice(0, 3),
      currentlyTeachingCourse,
      currentLoad,
      historicalLoad: Number(historicalLoad.toFixed(1)),
      strongSignal,
    });
  }

  // 2. Also inspect instructors already assigned to a directly back-to-back section
  //    of this same course right now (even if they didn't teach this course before).
  const currentCourseInsts = new Set(
    currentCourseAssigned.map((item) => item.section.instructor?.trim() || '').filter(Boolean)
  );
  for (const inst of currentCourseInsts) {
    if (candidatesByName.has(inst)) continue;
    if (hasTimeConflict(ctx, inst, section.meetings, courseKey, section.crn)) continue;

    const adj = evalAdjacentBlock(inst);
    if (!adj.isBackToBack && !adj.isAdjacentOrder) continue;

    const meta = HISTORICAL_INSTRUCTOR_META[inst];
    const fLoad = meta?.fl || 0;
    const sLoad = meta?.sl || 0;
    const activeTerms = (fLoad > 0 ? 1 : 0) + (sLoad > 0 ? 1 : 0);
    const historicalLoad = activeTerms > 0 ? (fLoad + sLoad) / activeTerms : 0;
    const currentLoad = ctx.loadByInstructor.get(inst) || 0;

    if (currentLoad >= 10) continue;

    let score = adj.isBackToBack ? 2.6 : 1.1;
    const reasons: string[] = [adj.isBackToBack ? 'شعبة متتالية له' : 'يدرّس نفس المقرر حالياً'];

    if (targetPeriod && meta) {
      if (meta.fp.includes(targetPeriod) || meta.sp.includes(targetPeriod)) {
        score *= 1.35;
        reasons.push('نفس الفترة');
      }
    }

    candidatesByName.set(inst, {
      instructor: inst,
      score,
      reasons: reasons.slice(0, 3),
      currentlyTeachingCourse: true,
      currentLoad,
      historicalLoad: Number(historicalLoad.toFixed(1)),
      strongSignal: false,
    });
  }

  const ranked = [...candidatesByName.values()]
    .filter((c) => c.score > 0.25)
    .sort((a, b) => b.score - a.score);

  if (ranked.length === 0) return [];

  // Calibrated course-level probability pool:
  // Across the whole college, ~53.5% of assigned sections match a same-course historical instructor
  // (higher when we have strong both-term idle candidates or a back-to-back current block).
  // We convert raw relative weights into an honest probability distribution that leaves room
  // for brand-new or cross-course transfers rather than falsely claiming 100%.
  const totalScore = ranked.reduce((s, c) => s + c.score, 0);
  const hasIdleBothTerms = ranked.some((c) => c.strongSignal && c.currentLoad === 0);
  const hasBackToBack = ranked.some((c) => c.reasons.includes('شعبة متتالية له'));
  const priorOtherWeight = hasBackToBack ? 3.2 : hasIdleBothTerms ? 4.2 : 6.0;

  const results: InstructorPrediction[] = [];
  for (const c of ranked.slice(0, maxResults)) {
    const rawProb = (c.score / (totalScore + priorOtherWeight)) * 100;
    const percent = Math.max(5, Math.min(72, Math.round(rawProb)));
    results.push({
      instructor: c.instructor,
      percent,
      reasons: c.reasons,
      currentlyTeachingCourse: c.currentlyTeachingCourse,
      currentLoad: c.currentLoad,
      historicalLoad: c.historicalLoad,
    });
  }

  return results;
}
