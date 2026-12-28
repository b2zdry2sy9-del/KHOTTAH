export type DayCode = 'U' | 'M' | 'T' | 'W' | 'R' | 'S';

export type CampusType = 'male' | 'female';

export type SortBy = 'early' | 'late' | 'compact' | 'days';

export interface BlockedTimeSlot {
  id: string;
  label: string;
  days: DayCode[];
  startMin: number;
  endMin: number;
  enabled: boolean;
}

export interface Meeting {
  day: string;
  startMin: number;
  endMin: number;
}

export interface FinalExam {
  day: string;
  date: string;
  startMin: number;
  endMin: number;
}

export interface Section {
  crn: string;
  section: string;
  instructor: string;
  status: string;
  isClosed: boolean;
  campus?: CampusType;
  meetings: Meeting[];
  finals: FinalExam[];
}

export interface CourseColor {
  bg: string;
  border: string;
  text: string;
  badge: string;
}

export interface BankCourse {
  code: string;
  title: string;
  sections: Section[];
  color: CourseColor;
  college?: string;
  department?: string;
}

export interface Course extends BankCourse {
  enabled: boolean;
  expanded: boolean;
  pinnedCrn: string | null;
  excludedCrns: string[];
  preferredInstructor?: string | null;
}

export interface GeneratedScheduleItem {
  courseCode: string;
  courseTitle: string;
  color: CourseColor;
  section: Section;
  altCrns?: string[];
}

export interface GeneratedSchedule {
  id: string;
  items: GeneratedScheduleItem[];
  daysUsed: DayCode[];
  earliestStart: number;
  latestEnd: number;
  totalGapMin: number;
  label?: string;
}

export interface ScrapedMeetingInput {
  type: 'CLASS' | 'FINAL';
  day: string;
  date?: string;
  startMin: number;
  endMin: number;
}

export interface ScrapedSectionInput {
  crn: string;
  course: string;
  title: string;
  section?: string;
  instructor?: string;
  status?: string;
  isClosed?: boolean;
  campus?: CampusType;
  college?: string;
  department?: string;
  meetings: (ScrapedMeetingInput | string)[];
}

export interface AIInstructorPreference {
  courseKey: string;
  instructor: string;
}

export interface AIPreferencesResult {
  offDays: DayCode[];
  minTime: string;
  maxTime: string;
  excludeClosed: boolean;
  preventSameDayExams: boolean;
  sortBy: SortBy;
  preferences?: {
    preferEarly?: boolean;
    preferLate?: boolean;
    preferCompact?: boolean;
    preferFewerDays?: boolean;
  };
  instructorPreferences?: AIInstructorPreference[];
  clearAllInstructorFilters?: boolean;
  enableCourseKeys?: string[];
  disableCourseKeys?: string[];
  autoFillTotalCourses?: number;
  explanation: string;
}

export interface ConflictSuggestion {
  label: string;
  description: string;
  actionType:
    | 'remove_off_day'
    | 'include_closed'
    | 'widen_time'
    | 'allow_same_day_exams'
    | 'unpin_section'
    | 'clear_excluded_crns'
    | 'clear_instructor'
    | 'disable_course'
    | 'info';
  actionValue: string;
}

export interface ConflictCause {
  title: string;
  detail: string;
  involvedCourses: string[];
}

export interface ConflictExplanationResult {
  summary: string;
  causes: ConflictCause[];
  suggestions: ConflictSuggestion[];
}
