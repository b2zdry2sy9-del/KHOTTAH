import type { BankCourse } from '../types/schedule.ts';
import { USUL_DIN_PLANS } from './usulDinPlans.ts';
import { HURAYMILA_COLLEGE_NAME, HURAYMILA_PLANS } from './huraymilaPlans.ts';
import { ARABIC_COLLEGE_NAME, ARABIC_LANG_PLANS } from './arabicLangPlans.ts';

export const SHARIA_PLAN_PROGRESS_STORAGE_KEY = 'khutta_sharia_plan_progress_v1';
export const ACTIVE_STUDY_PLAN_STORAGE_KEY = 'khutta_active_study_plan_v1';
export const PLAN_PROGRESS_KEY_PREFIX = 'khutta_plan_progress_v1_';

export interface StudyPlanCourse {
  code: string;
  title: string;
  hours: number;
  prerequisites: string[];
  note?: string;
}

export interface StudyPlanLevel {
  level: number;
  label: string;
  hours: number;
  courses: StudyPlanCourse[];
}

export interface StudyPlanElectiveGroup {
  id: string;
  title: string;
  requiredHours: number;
  requiredCount?: number;
  mandatory?: boolean;
  level?: number;
  cohortNote?: string;
  countByHoursOnly?: boolean;
  requiredCountNote?: string;
  courses: StudyPlanCourse[];
}

export interface StudyPlanDefinition {
  university: string;
  college: string;
  program: string;
  id: string;
  shortLabel: string;
  badge: string;
  title: string;
  documentDate: string;
  totalLevels: number;
  totalCourses: number;
  totalHours: number;
  coreCourses: number;
  coreHours: number;
  electiveRequiredHours: number;
  sourceVerified?: boolean;
  sourceLabel: string;
  prerequisitesVerified?: boolean;
  prerequisitesSource?: string;
  prerequisitesNote: string;
  levels: StudyPlanLevel[];
  electiveGroups: StudyPlanElectiveGroup[];
}

export interface PlanCourseMeta {
  course: StudyPlanCourse;
  isElective: boolean;
  level?: number;
  levelLabel?: string;
  groupId?: string;
  groupTitle?: string;
}

export const SHARIA_STUDY_PLAN_1447: StudyPlanDefinition = {
  university: 'جامعة الإمام محمد بن سعود الإسلامية',
  college: 'كلية الشريعة',
  program: 'بكالوريوس الشريعة',
  id: '1447-F1',
  shortLabel: 'خطة 1447هـ',
  badge: 'الأحدث · الموصى بها',
  title: 'خطة 1447هـ (الفصل الدراسي الأول)',
  documentDate: '2026-07-26',
  totalLevels: 8,
  totalCourses: 79,
  totalHours: 190,
  coreCourses: 64,
  coreHours: 160,
  electiveRequiredHours: 30,
  sourceVerified: true,
  sourceLabel: 'خطة كلية الشريعة الرسمية — عمادة القبول والتسجيل (الفصل الأول 1447هـ)',
  prerequisitesVerified: true,
  prerequisitesSource: 'ملف متطلبات كلية الشريعة',
  prerequisitesNote:
    'المتطلبات السابقة موثّقة ومطابقة في 33 مقرراً: المقررات غير المذكورة في قائمة القيود والمقررات من خارج التخصص لا تتطلب متطلبات سابقة، ويُكتفى باختيار مقرر بحث علمي واحد فقط لطلاب الدفعة 45 وما بعدها. يُنصح بالتحقق من نظام بانر عند أي تحديث جديد.',
  levels: [
    {
      level: 1,
      label: 'الفصل الأول',
      hours: 23,
      courses: [
        { code: 'اصل 1116', title: 'الحكم الشرعي', hours: 3, prerequisites: [] },
        { code: 'سنه 1116', title: 'أحاديث الأحكام 1', hours: 3, prerequisites: [] },
        { code: 'عدل 1151', title: 'المدخل إلى الأنظمة', hours: 2, prerequisites: [] },
        { code: 'فقه 1115', title: 'تاريخ الفقه', hours: 2, prerequisites: [] },
        { code: 'فقه 1116', title: 'فقه العبادات 1', hours: 5, prerequisites: [] },
        { code: 'قرا 1116', title: 'القرآن الكريم 1', hours: 1, prerequisites: [] },
        { code: 'قرا 1117', title: 'تفسير آيات الأحكام 1', hours: 3, prerequisites: [] },
        { code: 'نحو 1116', title: 'النحو 1', hours: 4, prerequisites: [] },
      ],
    },
    {
      level: 2,
      label: 'الفصل الثاني',
      hours: 21,
      courses: [
        { code: 'اصل 1151', title: 'أدلة الأحكام 1', hours: 4, prerequisites: ['اصل 1116'] },
        { code: 'سنه 1216', title: 'أحاديث الأحكام 2', hours: 2, prerequisites: [] },
        { code: 'عقد 1151', title: 'العقيدة 1', hours: 3, prerequisites: [] },
        { code: 'فقه 1151', title: 'فقه العبادات 2', hours: 5, prerequisites: ['فقه 1116'] },
        { code: 'قرا 1151', title: 'القرآن الكريم 2', hours: 1, prerequisites: [] },
        { code: 'قرا 1152', title: 'تفسير آيات الأحكام 2', hours: 2, prerequisites: [] },
        { code: 'نحو 1151', title: 'النحو 2', hours: 4, prerequisites: [] },
      ],
    },
    {
      level: 3,
      label: 'الفصل الثالث',
      hours: 21,
      courses: [
        { code: 'اصل 1217', title: 'أدلة الأحكام 2', hours: 2, prerequisites: ['اصل 1151'] },
        { code: 'سنه 1217', title: 'مصطلح الحديث وتخريجه', hours: 2, prerequisites: [] },
        { code: 'عدل 1251', title: 'نظام العمل', hours: 2, prerequisites: ['عدل 1151'] },
        { code: 'عقد 1251', title: 'العقيدة 2', hours: 2, prerequisites: [] },
        { code: 'فقه 1217', title: 'فقه العبادات 3', hours: 5, prerequisites: ['فقه 1151'] },
        { code: 'قرا 1216', title: 'القرآن الكريم 3', hours: 1, prerequisites: [] },
        { code: 'قرا 1217', title: 'تفسير آيات الأحكام 3', hours: 2, prerequisites: [] },
        { code: 'قرا 1218', title: 'علوم القرآن', hours: 1, prerequisites: [] },
        { code: 'نحو 1216', title: 'النحو 3', hours: 4, prerequisites: [] },
      ],
    },
    {
      level: 4,
      label: 'الفصل الرابع',
      hours: 21,
      courses: [
        { code: 'اصل 1252', title: 'أدلة الأحكام 3', hours: 3, prerequisites: ['اصل 1217'] },
        { code: 'اصل 1253', title: 'مناهج البحث وأخلاقياته', hours: 2, prerequisites: ['اصل 1116', 'عدل 1151', 'فقه 1116'] },
        { code: 'اصل 1254', title: 'الخلاف والمناظرة', hours: 3, prerequisites: ['اصل 1116'] },
        { code: 'عدل 1352', title: 'القانون الدولي', hours: 2, prerequisites: [] },
        { code: 'عدل 1451', title: 'الوسائل البديلة لتسوية المنازعات', hours: 2, prerequisites: ['عدل 1151'] },
        { code: 'عقد 1351', title: 'العقيدة 3', hours: 2, prerequisites: [] },
        { code: 'فقه 1251', title: 'فقه الأطعمة', hours: 2, prerequisites: ['فقه 1116'] },
        { code: 'فقه 1252', title: 'فقه المعاملات 1', hours: 4, prerequisites: [] },
        { code: 'قرا 1251', title: 'القرآن الكريم 4', hours: 1, prerequisites: [] },
      ],
    },
    {
      level: 5,
      label: 'الفصل الخامس',
      hours: 25,
      courses: [
        { code: 'اصل 1351', title: 'القواعد الفقهية 1', hours: 2, prerequisites: [] },
        { code: 'اصل 1354', title: 'أدلة الأحكام 4', hours: 2, prerequisites: ['اصل 1116'] },
        { code: 'سنه 1351', title: 'أحاديث الأحكام 3', hours: 2, prerequisites: [] },
        { code: 'عدل 1351', title: 'النظام التجاري', hours: 3, prerequisites: ['عدل 1151'] },
        { code: 'عدل 1353', title: 'النظام الإداري', hours: 3, prerequisites: ['عدل 1151'] },
        { code: 'فقه 1351', title: 'فقه المعاملات 2', hours: 4, prerequisites: ['فقه 1252'] },
        { code: 'فقه 1352', title: 'الفرائض 1', hours: 4, prerequisites: [] },
        { code: 'فقه 1353', title: 'فقه العقوبات', hours: 3, prerequisites: [] },
        { code: 'قرا 1351', title: 'القرآن الكريم 5', hours: 1, prerequisites: [] },
        { code: 'قرا 1352', title: 'القرآن الكريم 6', hours: 1, prerequisites: [] },
      ],
    },
    {
      level: 6,
      label: 'الفصل السادس',
      hours: 26,
      courses: [
        { code: 'اصل 1356', title: 'دلالات الألفاظ 1', hours: 4, prerequisites: ['اصل 1354'] },
        { code: 'اصل 1357', title: 'القواعد الفقهية 2', hours: 2, prerequisites: ['اصل 1351'] },
        { code: 'اصل 1452', title: 'مقاصد الشريعة', hours: 2, prerequisites: ['اصل 1354'] },
        { code: 'عدل 1354', title: 'نظام المعاملات المدنية', hours: 3, prerequisites: ['عدل 1151'] },
        { code: 'عدل 1452', title: 'نظام الإجراءات الجزائية', hours: 2, prerequisites: ['عدل 1151'] },
        { code: 'عدل 1453', title: 'النظام الجزائي العام', hours: 2, prerequisites: ['عدل 1151'] },
        { code: 'فقه 1356', title: 'فقه القضاء', hours: 2, prerequisites: [] },
        { code: 'فقه 1357', title: 'الفرائض 2', hours: 4, prerequisites: ['فقه 1352'] },
        { code: 'فقه 1358', title: 'فقه الأسرة 1', hours: 4, prerequisites: ['فقه 1252'] },
        { code: 'قرا 1451', title: 'القرآن الكريم 7', hours: 1, prerequisites: [] },
      ],
    },
    {
      level: 7,
      label: 'الفصل السابع',
      hours: 23,
      courses: [
        { code: 'اصل 1451', title: 'دلالات الألفاظ 2', hours: 4, prerequisites: ['اصل 1356'] },
        { code: 'اصل 1453', title: 'تخريج الفروع على الأصول', hours: 2, prerequisites: ['اصل 1356'] },
        { code: 'اصل 1456', title: 'الاجتهاد', hours: 3, prerequisites: ['اصل 1356'] },
        { code: 'عدل 1456', title: 'الصياغة القانونية', hours: 3, prerequisites: ['اصل 1356'] },
        { code: 'عدل 1457', title: 'نظام المرافعات', hours: 2, prerequisites: ['عدل 1351'] },
        { code: 'عدل 1458', title: 'نظام الإثبات والتنفيذ', hours: 2, prerequisites: ['عدل 1351'] },
        { code: 'عقد 1456', title: 'الأديان والمذاهب والفرق', hours: 2, prerequisites: [] },
        { code: 'فقه 1451', title: 'فقه الأسرة 2', hours: 2, prerequisites: ['فقه 1358'] },
        { code: 'فقه 1454', title: 'فقه النوازل', hours: 2, prerequisites: [] },
        { code: 'قرا 1456', title: 'القرآن الكريم 8', hours: 1, prerequisites: [] },
      ],
    },
    {
      level: 8,
      label: 'الفصل الثامن',
      hours: 0,
      courses: [
        {
          code: 'شرع 1496',
          title: 'التدريب الميداني',
          hours: 0,
          prerequisites: ['اصل 1356', 'عدل 1351', 'فقه 1358'],
        },
      ],
    },
  ],
  electiveGroups: [
    {
      id: 'uni_mandatory_1447',
      title: 'متطلب جامعي إجباري - الشريعة',
      requiredHours: 2,
      requiredCount: 1,
      mandatory: true,
      courses: [
        { code: 'عال 1001', title: 'أساسيات الذكاء الاصطناعي', hours: 2, prerequisites: [] },
      ],
    },
    {
      id: 'sharia_f6_research_1447',
      title: 'اختياري الفصل السادس — البحث العلمي',
      requiredHours: 1,
      requiredCount: 1,
      level: 6,
      cohortNote: 'يُكتفى باختيار بحث علمي واحد فقط لطلاب الدفعة 45 وما بعدها.',
      courses: [
        { code: 'اصل 1495', title: 'البحث العلمي (أصول الفقه)', hours: 1, prerequisites: ['اصل 1253'] },
        { code: 'عدل 1495', title: 'البحث العلمي (الأنظمة)', hours: 1, prerequisites: ['اصل 1253'] },
        { code: 'فقه 1495', title: 'البحث العلمي (الفقه)', hours: 1, prerequisites: ['اصل 1253'] },
      ],
    },
    {
      id: 'sharia_f7_elective_1447',
      title: 'اختياري الفصل السابع',
      requiredHours: 3,
      requiredCount: 1,
      level: 7,
      courses: [
        { code: 'حسب 1481', title: 'مبادئ محاسبة الزكاة والضريبة', hours: 3, prerequisites: [] },
        { code: 'عدل 1481', title: 'الملكية الفكرية', hours: 3, prerequisites: [] },
        { code: 'فقه 1481', title: 'فقه أنظمة الأوقاف والعمل الخيري', hours: 3, prerequisites: [] },
        { code: 'فقه 1482', title: 'مقدمة في فقه المصارف والأسواق', hours: 3, prerequisites: [] },
        { code: 'فقه 1483', title: 'فقه الأنشطة العقارية', hours: 3, prerequisites: [] },
      ],
    },
    {
      id: 'academic_skills_1447',
      title: 'المهارات الأكاديمية',
      requiredHours: 4,
      requiredCount: 2,
      courses: [
        { code: 'احص 1001', title: 'أساسيات الإحصاء', hours: 2, prerequisites: [] },
        { code: 'اصت 1001', title: 'مهارات التفكير', hours: 2, prerequisites: [] },
        { code: 'بلغ 1001', title: 'مهارات القراءة', hours: 2, prerequisites: [] },
        { code: 'تال 1001', title: 'المهارات التقنية', hours: 2, prerequisites: [] },
        { code: 'نهج 1001', title: 'مهارات التعلم الجامعي', hours: 2, prerequisites: [] },
      ],
    },
    {
      id: 'communication_skills_1447',
      title: 'المهارات التواصلية والشخصية',
      requiredHours: 4,
      requiredCount: 2,
      courses: [
        { code: 'ادب 1001', title: 'مهارات التحرير والخطاب', hours: 2, prerequisites: [] },
        { code: 'حيا 1001', title: 'الثقافة الصحية', hours: 2, prerequisites: [] },
        { code: 'ذاع 1001', title: 'مهارات الاتصال', hours: 2, prerequisites: [] },
        { code: 'نحو 1001', title: 'المهارات اللغوية', hours: 2, prerequisites: [] },
        { code: 'نفس 1001', title: 'الصحة النفسية', hours: 2, prerequisites: [] },
      ],
    },
    {
      id: 'history_national_values_1447',
      title: 'قيم تاريخية ووطنية واجتماعية',
      requiredHours: 4,
      requiredCount: 2,
      courses: [
        { code: 'ترخ 1001', title: 'دراسات في السيرة النبوية', hours: 2, prerequisites: [] },
        { code: 'ترخ 1002', title: 'التاريخ الوطني', hours: 2, prerequisites: [] },
        { code: 'ثقف 1001', title: 'فقه الحقوق والواجبات', hours: 2, prerequisites: [] },
        { code: 'جغر 1001', title: 'البيئة والتنمية المستدامة', hours: 2, prerequisites: [] },
        { code: 'خدم 1001', title: 'مهارات العمل التطوعي', hours: 2, prerequisites: [] },
      ],
    },
    {
      id: 'career_skills_1447',
      title: 'المهارات المهنية وسوق العمل',
      requiredHours: 4,
      requiredCount: 2,
      courses: [
        { code: 'ادت 1001', title: 'مهارات القيادة', hours: 2, prerequisites: [] },
        { code: 'دار 1001', title: 'الابتكار وريادة الأعمال', hours: 2, prerequisites: [] },
        { code: 'رحب 1001', title: 'قيم العمل وأخلاقياته', hours: 2, prerequisites: [] },
        { code: 'مال 1001', title: 'مهارات التخطيط المالي', hours: 2, prerequisites: [] },
        { code: 'نجل 1001', title: 'مهارات اللغة الإنجليزية', hours: 2, prerequisites: [] },
      ],
    },
    {
      id: 'ai_data_1447',
      title: 'الذكاء الاصطناعي والبيانات',
      requiredHours: 2,
      requiredCount: 1,
      courses: [
        { code: 'تال 1002', title: 'علم البيانات', hours: 2, prerequisites: [] },
        { code: 'عال 1002', title: 'التفاعل بين الإنسان والذكاء الاصطناعي', hours: 2, prerequisites: [] },
        { code: 'عال 1003', title: 'الذكاء التوليدي', hours: 2, prerequisites: [] },
        { code: 'نال 1001', title: 'ذكاء الأعمال', hours: 2, prerequisites: [] },
      ],
    },
    {
      id: 'free_electives_1447',
      title: 'مقررات حرة لكلية الشريعة',
      requiredHours: 6,
      countByHoursOnly: true,
      requiredCountNote: 'تُحسب بالساعات (6 وحدات): إما 3 مقررات × 2 أو مقررين × 3',
      courses: [
        { code: 'ترخ 1320', title: 'كتابة المحتوى التاريخي', hours: 2, prerequisites: [] },
        { code: 'ترخ 1328', title: 'مدخل لتاريخ العلوم الأمنية والعسكرية', hours: 2, prerequisites: [] },
        { code: 'جغر 1104', title: 'مدخل إلى النظم المعلومات الجغرافية', hours: 2, prerequisites: [] },
        { code: 'جمع 1105', title: 'المجتمع السعودي', hours: 2, prerequisites: [] },
        { code: 'جمع 1113', title: 'التشريعات الاجتماعية', hours: 2, prerequisites: [] },
        { code: 'جمع 1447', title: 'التنمية الحضرية وأنسنة المدن', hours: 2, prerequisites: [] },
        { code: 'خدم 1217', title: 'التوجيه والإرشاد الأسري', hours: 2, prerequisites: [] },
        { code: 'خدم 1218', title: 'الابتكار والتسويق الاجتماعي', hours: 2, prerequisites: [] },
        { code: 'خدم 1230', title: 'المسؤولية الاجتماعية', hours: 2, prerequisites: [] },
        { code: 'خدم 1231', title: 'قياس تجربة العميل', hours: 2, prerequisites: [] },
        { code: 'خدم 1235', title: 'تصميم وتقويم البرامج الاجتماعية', hours: 2, prerequisites: [] },
        { code: 'صحف 1101', title: 'الإعلام السعودي', hours: 2, prerequisites: [] },
        { code: 'صحف 1103', title: 'الكتابة لوسائل الإعلام', hours: 2, prerequisites: [] },
        { code: 'صحف 1204', title: 'الأنظمة والأخلاقيات الإعلامية', hours: 2, prerequisites: [] },
        { code: 'علق 1308', title: 'الرأي العام', hours: 2, prerequisites: [] },
        { code: 'علق 2207', title: 'الإعلام وقضايا المجتمع', hours: 2, prerequisites: [] },
        { code: 'نفس 1101', title: 'علم النفس العام', hours: 3, prerequisites: [] },
        { code: 'نفس 1103', title: 'علم نفس النمو (الطفولة والمراهقة)', hours: 3, prerequisites: [] },
        { code: 'نفس 1108', title: 'علم النفس التربوي', hours: 3, prerequisites: [] },
        { code: 'نفس 1308', title: 'علم النفس الإيجابي', hours: 2, prerequisites: [] },
        { code: 'نفس 1309', title: 'علم النفس السيبراني', hours: 2, prerequisites: [] },
      ],
    },
  ],
};

function normalizePlanTitle(text: string): string {
  return String(text || '')
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/\s+/g, '')
    .trim();
}

const PLAN_TO_BANK_ALIAS: Record<string, string> = {
  'عدل 1451': '1451::الوسائل البديلة لتسوية المنازع',
};

const BANK_KEY_TO_PLAN_META = new Map<string, PlanCourseMeta>();
const PLAN_COURSE_BY_CODE = new Map<string, PlanCourseMeta>();

for (const level of SHARIA_STUDY_PLAN_1447.levels) {
  for (const course of level.courses) {
    const meta: PlanCourseMeta = {
      course,
      isElective: false,
      level: level.level,
      levelLabel: level.label,
    };
    PLAN_COURSE_BY_CODE.set(course.code, meta);
    const numeric = course.code.match(/\d+/)?.[0] ?? '';
    if (PLAN_TO_BANK_ALIAS[course.code]) {
      BANK_KEY_TO_PLAN_META.set(PLAN_TO_BANK_ALIAS[course.code], meta);
    }
    if (numeric) {
      BANK_KEY_TO_PLAN_META.set(`${numeric}::${normalizePlanTitle(course.title)}`, meta);
    }
  }
}

for (const group of SHARIA_STUDY_PLAN_1447.electiveGroups) {
  for (const course of group.courses) {
    const meta: PlanCourseMeta = {
      course,
      isElective: true,
      level: group.level,
      groupId: group.id,
      groupTitle: group.title,
    };
    PLAN_COURSE_BY_CODE.set(course.code, meta);
    const numeric = course.code.match(/\d+/)?.[0] ?? '';
    if (numeric) {
      BANK_KEY_TO_PLAN_META.set(`${numeric}::${normalizePlanTitle(course.title)}`, meta);
    }
  }
}

export const ALL_STUDY_PLANS: StudyPlanDefinition[] = [
  SHARIA_STUDY_PLAN_1447,
  ...USUL_DIN_PLANS,
  ...ARABIC_LANG_PLANS,
  ...HURAYMILA_PLANS,
];

export const STUDY_PLAN_GROUPS: { college: string; plans: StudyPlanDefinition[] }[] = [
  {
    college: SHARIA_STUDY_PLAN_1447.college,
    plans: [SHARIA_STUDY_PLAN_1447],
  },
  {
    college: 'كلية أصول الدين والدعوة',
    plans: USUL_DIN_PLANS,
  },
  {
    college: ARABIC_COLLEGE_NAME,
    plans: ARABIC_LANG_PLANS,
  },
  {
    college: HURAYMILA_COLLEGE_NAME,
    plans: HURAYMILA_PLANS,
  },
];

export function getStudyPlanById(planId: string): StudyPlanDefinition {
  return ALL_STUDY_PLANS.find((p) => p.id === planId) ?? SHARIA_STUDY_PLAN_1447;
}

export function getStorageKeyForPlan(planId: string): string {
  if (planId === SHARIA_STUDY_PLAN_1447.id) {
    return SHARIA_PLAN_PROGRESS_STORAGE_KEY;
  }
  return `${PLAN_PROGRESS_KEY_PREFIX}${planId}`;
}

export function getPlanCourseMetaByCode(
  code: string,
  plan: StudyPlanDefinition = SHARIA_STUDY_PLAN_1447
): PlanCourseMeta | null {
  if (plan.id === SHARIA_STUDY_PLAN_1447.id) {
    return PLAN_COURSE_BY_CODE.get(code) ?? null;
  }
  for (const level of plan.levels) {
    const hit = level.courses.find((c) => c.code === code);
    if (hit) {
      return {
        course: hit,
        isElective: false,
        level: level.level,
        levelLabel: level.label,
      };
    }
  }
  for (const group of plan.electiveGroups) {
    const hit = group.courses.find((c) => c.code === code);
    if (hit) {
      return {
        course: hit,
        isElective: true,
        level: group.level,
        groupId: group.id,
        groupTitle: group.title,
      };
    }
  }
  return null;
}

export function findPlanMetaForBankCourse(
  bankCourse: Pick<BankCourse, 'code' | 'title'>
): PlanCourseMeta | null {
  const exactAlias = BANK_KEY_TO_PLAN_META.get(`${bankCourse.code}::${bankCourse.title}`);
  if (exactAlias) return exactAlias;
  const normalized = `${bankCourse.code}::${normalizePlanTitle(bankCourse.title)}`;
  return BANK_KEY_TO_PLAN_META.get(normalized) ?? null;
}

export function findBankCourseForPlanCourse(
  planCourse: Pick<StudyPlanCourse, 'code' | 'title'>,
  courseBank: BankCourse[]
): BankCourse | null {
  const aliasKey = PLAN_TO_BANK_ALIAS[planCourse.code];
  if (aliasKey) {
    const hit = courseBank.find((c) => `${c.code}::${c.title}` === aliasKey);
    if (hit) return hit;
  }
  const numeric = planCourse.code.match(/\d+/)?.[0] ?? '';
  if (!numeric) return null;
  const normTarget = normalizePlanTitle(planCourse.title);
  return (
    courseBank.find(
      (c) => c.code === numeric && normalizePlanTitle(c.title) === normTarget
    ) ?? null
  );
}

export function getMissingPrerequisites(
  planCourse: StudyPlanCourse,
  completedCodes: Set<string>,
  plan: StudyPlanDefinition = SHARIA_STUDY_PLAN_1447
): StudyPlanCourse[] {
  const missing: StudyPlanCourse[] = [];
  for (const reqCode of planCourse.prerequisites) {
    if (!completedCodes.has(reqCode)) {
      const reqMeta = getPlanCourseMetaByCode(reqCode, plan);
      if (reqMeta) missing.push(reqMeta.course);
    }
  }
  return missing;
}

export function loadActiveStudyPlanId(): string {
  try {
    const saved = localStorage.getItem(ACTIVE_STUDY_PLAN_STORAGE_KEY);
    if (saved && ALL_STUDY_PLANS.some((p) => p.id === saved)) {
      return saved;
    }
  } catch {
    // ignore storage errors
  }
  return SHARIA_STUDY_PLAN_1447.id;
}

export function saveActiveStudyPlanId(planId: string): void {
  try {
    localStorage.setItem(ACTIVE_STUDY_PLAN_STORAGE_KEY, planId);
  } catch {
    // ignore storage errors
  }
}

export function loadCompletedPlanCodesForPlan(planId: string): Set<string> {
  try {
    const raw = localStorage.getItem(getStorageKeyForPlan(planId));
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return new Set(parsed.filter((x): x is string => typeof x === 'string'));
    }
  } catch {
    // ignore storage errors
  }
  return new Set();
}

export function saveCompletedPlanCodesForPlan(
  planId: string,
  codes: Set<string>
): void {
  try {
    localStorage.setItem(getStorageKeyForPlan(planId), JSON.stringify([...codes]));
  } catch {
    // ignore storage errors
  }
}

export function loadCompletedPlanCodes(): Set<string> {
  return loadCompletedPlanCodesForPlan(SHARIA_STUDY_PLAN_1447.id);
}

export function saveCompletedPlanCodes(codes: Set<string>): void {
  saveCompletedPlanCodesForPlan(SHARIA_STUDY_PLAN_1447.id, codes);
}
