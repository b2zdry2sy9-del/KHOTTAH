import { DEFAULT_COURSE_BANK } from '../data/defaultCourseBank';
import type { BankCourse } from '../types/schedule';
import { getCourseKey, parseSeatInfo } from './scheduleEngine';

// Historical Banner corrections kept so returning users' saved localStorage
// banks migrate cleanly to the current built-in bank without wiping personal schedules.
const REMOVED_BUILTIN_CRN: { courseKey: string; crn: string } = {
  courseKey: '1456::الاجتهاد',
  crn: '23618',
};

const DEC27_INSTRUCTOR_REPLACEMENTS: Record<string, string> = {
  '11021': 'عبدالملك احمد المسعود',
  '23428': 'عبدالرحمن علي الريس',
  '26130': 'عبدالرحمن علي الريس',
  '23361': 'عبدالرحمن علي الريس',
  '23851': 'عبدالرحمن علي الريس',
  '26149': 'عبدالرحمن علي الريس',
  '26150': 'عبدالرحمن علي الريس',
  '23537': 'عبدالرحمن علي الريس',
  '26157': 'عبدالرحمن علي الريس',
  '26158': 'عبدالرحمن علي الريس',
  '23767': 'عبدالرحمن علي الريس',
  '26172': 'عبدالرحمن علي الريس',
  '26175': 'عبدالرحمن علي الريس',
  '23600': 'عبدالرحمن علي الريس',
  '23306': 'عبدالرحمن علي الريس',
  '23923': 'عبدالملك ابراهيم التميمي',
};

const DEC27_CLEARED_INSTRUCTORS: Record<string, string> = {
  '26145': 'تركي عبدالله سليمان المحيذيف',
  '26153': 'تركي عبدالله سليمان المحيذيف',
  '26155': 'عبدالملك ابراهيم التميمي',
  '26156': 'عبدالرحمن يوسف الشبل',
  '23734': 'عبدالرحمن يوسف الشبل',
};

const DEC28_INSTRUCTOR_REPLACEMENTS: Record<string, string> = {
  '23629': 'عبدالله عبدالرحمن الدهمش',
  '23977': 'د.عمر عبدالله المهيدب',
  '23978': 'د.عمر عبدالله المهيدب',
};

const OUTDATED_STATUS_BY_CRN: Record<string, string> = {
  '11023': '29 من 45 هو عدد المقاعد المتبقي.',
  '11092': '34 من 50 هو عدد المقاعد المتبقي.',
  '11312': '7 من 40 هو عدد المقاعد المتبقي.',
  '11384': '4 من 40 هو عدد المقاعد المتبقي.',
  '23228': '2 من 55 هو عدد المقاعد المتبقي.',
  '23251': '30 من 45 هو عدد المقاعد المتبقي.',
  '23309': '19 من 40 هو عدد المقاعد المتبقي.',
  '23316': '10 من 40 هو عدد المقاعد المتبقي.',
  '23324': '1 من 40 هو عدد المقاعد المتبقي.',
  '23345': '28 من 40 هو عدد المقاعد المتبقي.',
  '23349': '11 من 45 هو عدد المقاعد المتبقي.',
  '23356': '6 من 45 هو عدد المقاعد المتبقي.',
  '23441': '11 من 40 هو عدد المقاعد المتبقي.',
  '23442': '32 من 45 هو عدد المقاعد المتبقي.',
  '23458': '15 من 45 هو عدد المقاعد المتبقي.',
  '23470': '19 من 40 هو عدد المقاعد المتبقي.',
  '23479': '45 من 55 هو عدد المقاعد المتبقي.',
  '23491': '13 من 55 هو عدد المقاعد المتبقي.',
  '23492': '16 من 40 هو عدد المقاعد المتبقي.',
  '23501': '10 من 40 هو عدد المقاعد المتبقي.',
  '23530': '13 من 45 هو عدد المقاعد المتبقي.',
  '23535': '22 من 45 هو عدد المقاعد المتبقي.',
  '23637': '13 من 55 هو عدد المقاعد المتبقي.',
  '23638': '23 من 55 هو عدد المقاعد المتبقي.',
  '23692': '16 من 40 هو عدد المقاعد المتبقي.',
  '23699': '8 من 35 هو عدد المقاعد المتبقي.',
  '23771': '14 من 45 هو عدد المقاعد المتبقي.',
  '23789': '15 من 40 هو عدد المقاعد المتبقي.',
  '23826': '19 من 55 هو عدد المقاعد المتبقي.',
  '23830': '16 من 55 هو عدد المقاعد المتبقي.',
  '23869': '30 من 40 هو عدد المقاعد المتبقي.',
  '23907': '34 من 40 هو عدد المقاعد المتبقي.',
  '24995': '4 من 40 هو عدد المقاعد المتبقي.',
};

const REOPENED_BUILTIN_CRNS = new Set([
  '23564',
  '23571',
  '23973',
  '23346',
  '23629',
  '23828',
  '23318',
  '23725',
  '23448',
  '23227',
  '23487',
  '23517',
  '23636',
  '23208',
  '23258',
]);

const OUTDATED_FINAL_DATE_BY_CRN: Record<string, string> = {
  '23536': '2027-06-06',
  '23252': '2027-06-13',
  '23426': '2027-06-08',
  '23888': '2027-06-06',
  '23623': '2027-06-08',
  '23207': '2027-06-08',
};

const OUTDATED_SINGLE_MEETING_BY_CRN: Record<
  string,
  { day: string; startMin: number; endMin: number }
> = {
  '26102': { day: 'W', startMin: 930, endMin: 1070 },
};

function isKnownReplacedInstructor(
  crn: string,
  currentInstructor: string | undefined,
  defInstructor: string,
  defIsClosed: boolean | undefined
): boolean {
  const trimmed = currentInstructor?.trim();
  return (
    (crn === '23657' &&
      trimmed === 'تميم عثمان السلوم' &&
      defInstructor === 'عبدالله احمد السلمان') ||
    (crn === '23252' &&
      trimmed === 'ابراهيم عبدالله اللحيدان' &&
      defInstructor === 'بدر بن محمد الحمدان') ||
    (['23274', '23525', '23251', '23230'].includes(crn) &&
      trimmed === 'سعد محمد الزعاقي' &&
      defInstructor === 'عبدالله عبدالرحمن الدهمش') ||
    (['23695', '23650', '23514', '23250'].includes(crn) &&
      trimmed === 'عبدالله عبدالرحمن الدهمش' &&
      Boolean(defIsClosed) &&
      !defInstructor?.trim()) ||
    Boolean(
      DEC27_INSTRUCTOR_REPLACEMENTS[crn] &&
        trimmed === DEC27_INSTRUCTOR_REPLACEMENTS[crn] &&
        defInstructor?.trim() &&
        defInstructor !== currentInstructor
    ) ||
    Boolean(
      DEC27_CLEARED_INSTRUCTORS[crn] &&
        trimmed === DEC27_CLEARED_INSTRUCTORS[crn] &&
        !defInstructor?.trim()
    ) ||
    Boolean(
      DEC28_INSTRUCTOR_REPLACEMENTS[crn] &&
        trimmed === DEC28_INSTRUCTOR_REPLACEMENTS[crn] &&
        defInstructor?.trim() &&
        defInstructor !== currentInstructor
    )
  );
}

/**
 * Merges updates from DEFAULT_COURSE_BANK into a user's persisted course bank
 * or active course list while preserving custom user edits and pinned selections.
 */
export function syncWithDefaultBank<T extends BankCourse>(
  list: T[],
  appendMissingCourses: boolean
): T[] {
  const defaultByKey = new Map(DEFAULT_COURSE_BANK.map((c) => [getCourseKey(c), c]));
  const existingKeys = new Set<string>();

  const synced = list.map((course) => {
    const key = getCourseKey(course);
    existingKeys.add(key);
    const builtIn = defaultByKey.get(key);
    if (!builtIn) return course;

    const builtInSecByCrn = new Map(builtIn.sections.map((s) => [s.crn, s]));
    const existingCrns = new Set<string>();
    const isRemovedBuiltInCrn = (sec: { crn: string; instructor?: string }) =>
      key === REMOVED_BUILTIN_CRN.courseKey &&
      sec.crn === REMOVED_BUILTIN_CRN.crn &&
      !sec.instructor?.trim() &&
      !builtInSecByCrn.has(sec.crn);
    const activeSourceSections = course.sections.filter((sec) => !isRemovedBuiltInCrn(sec));
    const removedAnySection = activeSourceSections.length !== course.sections.length;

    const updatedSections = activeSourceSections.map((sec) => {
      existingCrns.add(sec.crn);
      const defSec = builtInSecByCrn.get(sec.crn);
      if (!defSec) return sec;

      const nextInstructor =
        isKnownReplacedInstructor(sec.crn, sec.instructor, defSec.instructor, defSec.isClosed) ||
        !sec.instructor?.trim()
          ? defSec.instructor
          : sec.instructor;
      const nextSection = sec.section?.trim() ? sec.section : defSec.section;

      const secSeat = parseSeatInfo(sec.status, sec.isClosed);
      const defSeat = parseSeatInfo(defSec.status, defSec.isClosed);
      const isOutdatedBuiltInStatus =
        OUTDATED_STATUS_BY_CRN[sec.crn] === sec.status?.trim() &&
        defSec.status !== sec.status;
      const isReopenedBuiltIn =
        REOPENED_BUILTIN_CRNS.has(sec.crn) && Boolean(sec.isClosed && !defSec.isClosed);
      const shouldUpdateStatus =
        isOutdatedBuiltInStatus ||
        isReopenedBuiltIn ||
        Boolean(defSec.isClosed && !sec.isClosed) ||
        Boolean(
          secSeat &&
            defSeat &&
            secSeat.capacity === defSeat.capacity &&
            defSeat.remaining < secSeat.remaining
        );
      const nextStatus = shouldUpdateStatus ? defSec.status : sec.status;
      const nextClosed = shouldUpdateStatus ? defSec.isClosed : sec.isClosed;

      const outdatedFinalDate = OUTDATED_FINAL_DATE_BY_CRN[sec.crn];
      const shouldUpdateFinals = Boolean(
        outdatedFinalDate &&
          sec.finals.length === 1 &&
          sec.finals[0].date === outdatedFinalDate &&
          defSec.finals.length > 0 &&
          defSec.finals[0].date !== outdatedFinalDate
      );
      const nextFinals = shouldUpdateFinals ? defSec.finals : sec.finals;

      const outdatedMeeting = OUTDATED_SINGLE_MEETING_BY_CRN[sec.crn];
      const shouldUpdateMeetings = Boolean(
        outdatedMeeting &&
          sec.meetings.length === 1 &&
          sec.meetings[0].day === outdatedMeeting.day &&
          sec.meetings[0].startMin === outdatedMeeting.startMin &&
          sec.meetings[0].endMin === outdatedMeeting.endMin &&
          defSec.meetings.length > 0 &&
          (defSec.meetings.length !== 1 ||
            defSec.meetings[0].day !== outdatedMeeting.day ||
            defSec.meetings[0].startMin !== outdatedMeeting.startMin ||
            defSec.meetings[0].endMin !== outdatedMeeting.endMin)
      );
      const nextMeetings = shouldUpdateMeetings ? defSec.meetings : sec.meetings;

      const nextCampus = defSec.campus ?? sec.campus;
      if (
        nextInstructor === sec.instructor &&
        nextSection === sec.section &&
        nextStatus === sec.status &&
        nextClosed === sec.isClosed &&
        nextMeetings === sec.meetings &&
        nextFinals === sec.finals &&
        nextCampus === sec.campus
      ) {
        return sec;
      }
      return {
        ...sec,
        instructor: nextInstructor,
        section: nextSection,
        status: nextStatus,
        isClosed: nextClosed,
        meetings: nextMeetings,
        finals: nextFinals,
        ...(nextCampus ? { campus: nextCampus } : {}),
      };
    });

    const missingSections = builtIn.sections.filter((s) => !existingCrns.has(s.crn));
    const sectionsChanged =
      removedAnySection ||
      missingSections.length > 0 ||
      updatedSections.some((s, i) => s !== activeSourceSections[i]);
    const nextCollege = course.college ?? builtIn.college;
    const nextDepartment = course.department ?? builtIn.department;
    const metaChanged =
      nextCollege !== course.college || nextDepartment !== course.department;
    if (!sectionsChanged && !metaChanged) return course;

    const metaPatch = metaChanged
      ? {
          ...(nextCollege ? { college: nextCollege } : {}),
          ...(nextDepartment ? { department: nextDepartment } : {}),
        }
      : {};

    const courseWithPinned = course as T & { pinnedCrn?: string; excludedCrns?: string[] };
    if (
      removedAnySection &&
      (courseWithPinned.pinnedCrn === REMOVED_BUILTIN_CRN.crn ||
        courseWithPinned.excludedCrns?.includes(REMOVED_BUILTIN_CRN.crn))
    ) {
      return {
        ...course,
        ...metaPatch,
        sections: [...updatedSections, ...missingSections],
        ...(courseWithPinned.pinnedCrn === REMOVED_BUILTIN_CRN.crn
          ? { pinnedCrn: undefined }
          : {}),
        ...(Array.isArray(courseWithPinned.excludedCrns)
          ? {
              excludedCrns: courseWithPinned.excludedCrns.filter(
                (crn) => crn !== REMOVED_BUILTIN_CRN.crn
              ),
            }
          : {}),
      };
    }
    return {
      ...course,
      ...metaPatch,
      sections: [...updatedSections, ...missingSections],
    };
  });

  if (appendMissingCourses) {
    for (const defCourse of DEFAULT_COURSE_BANK) {
      if (!existingKeys.has(getCourseKey(defCourse))) {
        synced.push(defCourse as T);
      }
    }
  }

  return synced;
}
