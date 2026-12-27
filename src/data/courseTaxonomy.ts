import type { BankCourse } from '../types/schedule.ts';
import { getCourseKey } from '../utils/scheduleEngine.ts';

export type CollegeId = 'sharia' | 'usul_uddin' | 'quran' | 'arabic' | 'applied' | 'other';
export type DepartmentId =
  | 'usul'
  | 'fiqh'
  | 'law'
  | 'sharia_general'
  | 'aqeedah'
  | 'quran_recitation'
  | 'tafsir'
  | 'qiraat'
  | 'quran_general'
  | 'arabic_grammar'
  | 'arabic_linguistics'
  | 'arabic_prosody'
  | 'arabic_general'
  | 'business'
  | 'accounting'
  | 'hr'
  | 'finance'
  | 'cyber'
  | 'programming'
  | 'networks'
  | 'science'
  | 'languages'
  | 'other';

export interface DepartmentMeta {
  id: DepartmentId;
  label: string;
}

export interface CollegeMeta {
  id: CollegeId;
  label: string;
  departments: DepartmentMeta[];
}

export interface CourseTaxonomy {
  college: CollegeId;
  department: DepartmentId;
}

export const CATALOG_COLLEGE_STORAGE_KEY = 'khutta_catalog_college_v1';

export const COLLEGES: CollegeMeta[] = [
  {
    id: 'sharia',
    label: 'كلية الشريعة',
    departments: [
      { id: 'usul', label: 'أصول الفقه' },
      { id: 'fiqh', label: 'الفقه' },
      { id: 'law', label: 'الأنظمة' },
      { id: 'sharia_general', label: 'عام والتدريب' },
    ],
  },
  {
    id: 'usul_uddin',
    label: 'كلية أصول الدين',
    departments: [
      { id: 'aqeedah', label: 'العقيدة والمذاهب المعاصرة' },
    ],
  },
  {
    id: 'quran',
    label: 'كلية القرآن الكريم',
    departments: [
      { id: 'quran_recitation', label: 'التلاوة والحفظ والقرآن' },
      { id: 'tafsir', label: 'التفسير وعلوم القرآن' },
      { id: 'qiraat', label: 'القراءات والتجويد' },
      { id: 'quran_general', label: 'التدريب والمشاريع' },
    ],
  },
  {
    id: 'arabic',
    label: 'كلية اللغة العربية',
    departments: [
      { id: 'arabic_grammar', label: 'النحو والصرف' },
      { id: 'arabic_linguistics', label: 'علم اللغة والدلالة' },
      { id: 'arabic_prosody', label: 'العروض والقافية' },
      { id: 'arabic_general', label: 'المهارات والبحث والتدريب' },
    ],
  },
  {
    id: 'applied',
    label: 'الكلية التطبيقية',
    departments: [
      { id: 'business', label: 'إدارة الأعمال' },
      { id: 'accounting', label: 'المحاسبة والزكاة' },
      { id: 'hr', label: 'الموارد البشرية' },
      { id: 'finance', label: 'المالية والتأمين' },
      { id: 'cyber', label: 'الأمن السيبراني' },
      { id: 'programming', label: 'البرمجة وتقنية المعلومات' },
      { id: 'networks', label: 'الشبكات' },
      { id: 'science', label: 'العلوم والكيمياء' },
      { id: 'languages', label: 'اللغة الإنجليزية والمهارات' },
    ],
  },
];

export const COLLEGE_LABEL_BY_ID: Record<CollegeId, string> = {
  sharia: 'كلية الشريعة',
  usul_uddin: 'كلية أصول الدين',
  quran: 'كلية القرآن الكريم',
  arabic: 'كلية اللغة العربية',
  applied: 'الكلية التطبيقية',
  other: 'تخصصات أخرى',
};

export const DEPARTMENT_LABEL_BY_ID: Record<DepartmentId, string> = {
  usul: 'أصول الفقه',
  fiqh: 'الفقه',
  law: 'الأنظمة',
  sharia_general: 'عام والتدريب',
  aqeedah: 'العقيدة والمذاهب المعاصرة',
  quran_recitation: 'التلاوة والحفظ والقرآن',
  tafsir: 'التفسير وعلوم القرآن',
  qiraat: 'القراءات والتجويد',
  quran_general: 'التدريب والمشاريع',
  arabic_grammar: 'النحو والصرف',
  arabic_linguistics: 'علم اللغة والدلالة',
  arabic_prosody: 'العروض والقافية',
  arabic_general: 'المهارات والبحث والتدريب',
  business: 'إدارة الأعمال',
  accounting: 'المحاسبة والزكاة',
  hr: 'الموارد البشرية',
  finance: 'المالية والتأمين',
  cyber: 'الأمن السيبراني',
  programming: 'البرمجة وتقنية المعلومات',
  networks: 'الشبكات',
  science: 'العلوم والكيمياء',
  languages: 'اللغة الإنجليزية والمهارات',
  other: 'أخرى',
};

const COURSE_TAXONOMY_BY_KEY: Record<string, CourseTaxonomy> = {
  "1001::مقاصد الشريعة": { college: "sharia", department: "usul" },
  "1116::الحكم الشرعي": { college: "sharia", department: "usul" },
  "1151::أدلة الأحكام 1": { college: "sharia", department: "usul" },
  "1217::أدلة الأحكام 2": { college: "sharia", department: "usul" },
  "1252::أدلة الأحكام 3": { college: "sharia", department: "usul" },
  "1253::مناهج البحث وأخلاقياته": { college: "sharia", department: "usul" },
  "1254::الخلاف والمناظرة": { college: "sharia", department: "usul" },
  "1351::القواعد الفقهية 1": { college: "sharia", department: "usul" },
  "1354::أدلة الأحكام 4": { college: "sharia", department: "usul" },
  "1356::دلالات الألفاظ 1": { college: "sharia", department: "usul" },
  "1357::القواعد الفقهية 2": { college: "sharia", department: "usul" },
  "1451::دلالات الألفاظ 2": { college: "sharia", department: "usul" },
  "1452::مقاصد الشريعة": { college: "sharia", department: "usul" },
  "1453::تخريج الفروع على الأصول": { college: "sharia", department: "usul" },
  "1456::الاجتهاد": { college: "sharia", department: "usul" },
  "1495::البحث العلمي (أصول الفقه )": { college: "sharia", department: "usul" },
  "2201::أصول الفقه 1": { college: "sharia", department: "usul" },
  "2202::أصول الفقه 2": { college: "sharia", department: "usul" },
  "2203::القواعد الفقهية": { college: "sharia", department: "usul" },
  "6121::دلالات الألفاظ": { college: "sharia", department: "usul" },
  "6122::دراسة تحليلية لنصوص أصولية": { college: "sharia", department: "usul" },
  "6125::دلالات الألفاظ : دراسة تطبيقية": { college: "sharia", department: "usul" },
  "6127::تطبیقات القواعد الفقھیة": { college: "sharia", department: "usul" },
  "6131::التعارض والترجيح": { college: "sharia", department: "usul" },
  "6132::التخريج عند الفقهاء والأصوليين": { college: "sharia", department: "usul" },
  "7111::الاجتهاد والفتوى": { college: "sharia", department: "usul" },
  "7112::المناهج الأصولية": { college: "sharia", department: "usul" },
  "7113::مقاصد الشريعة": { college: "sharia", department: "usul" },
  "7115::الاجتهاد ومناهج الفتوى": { college: "sharia", department: "usul" },
  "7116::مقاصد الشريعة": { college: "sharia", department: "usul" },
  "1151::المدخل إلى الأنظمة": { college: "sharia", department: "law" },
  "1251::نظام العمل": { college: "sharia", department: "law" },
  "1351::النظام التجاري": { college: "sharia", department: "law" },
  "1352::القانون الدولي": { college: "sharia", department: "law" },
  "1353::النظام الإداري": { college: "sharia", department: "law" },
  "1354::نظام المعاملات المدنية": { college: "sharia", department: "law" },
  "1451::الوسائل البديلة لتسوية المنازع": { college: "sharia", department: "law" },
  "1452::نظام الإجراءات الجزائية": { college: "sharia", department: "law" },
  "1453::النظام الجزائي العام": { college: "sharia", department: "law" },
  "1456::الصياغة القانونية": { college: "sharia", department: "law" },
  "1457::نظام المرافعات": { college: "sharia", department: "law" },
  "1458::نظام الإثبات والتنفيذ": { college: "sharia", department: "law" },
  "1481::الملكية الفكرية": { college: "sharia", department: "law" },
  "1495::البحث العلمي (الأنظمة)": { college: "sharia", department: "law" },
  "6121::التحقيق والإثبات الجنائي": { college: "sharia", department: "law" },
  "6133::أصول صياغة الأنظمة واللوائح": { college: "sharia", department: "law" },
  "1001::فقه العبادات والأسرة": { college: "sharia", department: "fiqh" },
  "1115::تاريخ الفقه": { college: "sharia", department: "fiqh" },
  "1116::فقه العبادات 1": { college: "sharia", department: "fiqh" },
  "1151::فقه العبادات 2": { college: "sharia", department: "fiqh" },
  "1217::فقه العبادات 3": { college: "sharia", department: "fiqh" },
  "1251::فقه الأطعمة": { college: "sharia", department: "fiqh" },
  "1252::فقه المعاملات 1": { college: "sharia", department: "fiqh" },
  "1351::فقه المعاملات 2": { college: "sharia", department: "fiqh" },
  "1352::الفرائض 1": { college: "sharia", department: "fiqh" },
  "1353::فقه العقوبات": { college: "sharia", department: "fiqh" },
  "1356::فقه القضاء": { college: "sharia", department: "fiqh" },
  "1357::الفرائض 2": { college: "sharia", department: "fiqh" },
  "1358::فقه الأسرة 1": { college: "sharia", department: "fiqh" },
  "1451::فقه الأسرة 2": { college: "sharia", department: "fiqh" },
  "1454::فقه النوازل": { college: "sharia", department: "fiqh" },
  "1481::فقه أنظمة الأوقاف والعمل الخيري": { college: "sharia", department: "fiqh" },
  "1482::مقدمة في فقه المصارف والأسواق": { college: "sharia", department: "fiqh" },
  "1483::فقه الأنشطة العقارية": { college: "sharia", department: "fiqh" },
  "1495::البحث العلمي (الفقه)": { college: "sharia", department: "fiqh" },
  "2101::فقه العبادات 1": { college: "sharia", department: "fiqh" },
  "2102::فقه العبادات 2": { college: "sharia", department: "fiqh" },
  "2103::فقه المعاملات المالية": { college: "sharia", department: "fiqh" },
  "2204::فقه الأسرة": { college: "sharia", department: "fiqh" },
  "2205::فقه الأطعمة والأيمان والجنايات والحدود": { college: "sharia", department: "fiqh" },
  "2306::فرائض": { college: "sharia", department: "fiqh" },
  "353::فرائض 2": { college: "sharia", department: "fiqh" },
  "432::فقه الجنايات": { college: "sharia", department: "fiqh" },
  "442::فقه الحدود والتعزيرات": { college: "sharia", department: "fiqh" },
  "6122::فقه العقوبات": { college: "sharia", department: "fiqh" },
  "6124::المھارات القضائیة": { college: "sharia", department: "fiqh" },
  "6125::فقه النوازل في العبادات": { college: "sharia", department: "fiqh" },
  "6126::نوازل الأوقاف والعمل الخیري": { college: "sharia", department: "fiqh" },
  "6133::النظريات الفقهية": { college: "sharia", department: "fiqh" },
  "7111::نوازل فقه الأسرة": { college: "sharia", department: "fiqh" },
  "7112::معاملات مالية معاصرة": { college: "sharia", department: "fiqh" },
  "7113::نوازل العقوبات": { college: "sharia", department: "fiqh" },
  "7151::قضايا فقهية معاصرة": { college: "sharia", department: "fiqh" },
  "7152::النظريات الفقهية": { college: "sharia", department: "fiqh" },
  "1496::التدريب الميداني": { college: "sharia", department: "sharia_general" },
  "1002::التاريخ الوطني": { college: "sharia", department: "sharia_general" },
  "1001::أساسيات الذكاء الاصطناعي": { college: "sharia", department: "sharia_general" },
  "0110::مبادئ الإحصاء": { college: "applied", department: "business" },
  "0103::مبادئ إدارة الأعمال": { college: "applied", department: "business" },
  "0104::مبادئ الإدارة": { college: "applied", department: "business" },
  "0105::إدارة الجودة الشاملة": { college: "applied", department: "business" },
  "0115::إدارة الموارد البشرية": { college: "applied", department: "business" },
  "0205::مبادئ الابتكار وريادة الأعمال": { college: "applied", department: "business" },
  "0208::قانون الأعمال": { college: "applied", department: "business" },
  "0290::التدريب الميداني": { college: "applied", department: "business" },
  "0293::تدريب ميداني": { college: "applied", department: "business" },
  "0294::تدريب ميداني 2": { college: "applied", department: "business" },
  "0298::مشروع التخرج": { college: "applied", department: "business" },
  "0935::الريادة في الأعمال": { college: "applied", department: "business" },
  "0941::السلوك التنظيمي": { college: "applied", department: "business" },
  "0942::إدارة الأعمال الدولية": { college: "applied", department: "business" },
  "0104::مبادئ الأعمال المصرفية": { college: "applied", department: "finance" },
  "0101::أساسيات أمن المعلومات": { college: "applied", department: "cyber" },
  "0102::مكونات أنظمة تقنية المعلومات": { college: "applied", department: "cyber" },
  "0104::أساسيات علم التشفير": { college: "applied", department: "cyber" },
  "0105::مبادئ التصميم في الأمن السيبراني": { college: "applied", department: "cyber" },
  "0201::ادارة المخاطر": { college: "applied", department: "cyber" },
  "0202::التهديدات السيبرانية": { college: "applied", department: "cyber" },
  "0208::ادارة أمن المعلومات": { college: "applied", department: "cyber" },
  "0209::أمن أنظمة التشغيل": { college: "applied", department: "cyber" },
  "0211::الاختراق الأخلاقي": { college: "applied", department: "cyber" },
  "0291::مشروع تخرج": { college: "applied", department: "cyber" },
  "0201::مبادئ التأمين وإدارة المخاطر": { college: "applied", department: "finance" },
  "0100::مبادئ المالية": { college: "applied", department: "finance" },
  "0102::مبادئ التمويل والاستثمار": { college: "applied", department: "finance" },
  "0103::حساب التفاضل والتكامل": { college: "applied", department: "science" },
  "0101::فيزياء عامة": { college: "applied", department: "science" },
  "0101::كيمياء غير عضوية": { college: "applied", department: "science" },
  "0102::كيمياء فيزيائية": { college: "applied", department: "science" },
  "0103::كيمياء تحليلية": { college: "applied", department: "science" },
  "0201::كيمياء عضوية": { college: "applied", department: "science" },
  "0202::طرق التحليل الكهربائي": { college: "applied", department: "science" },
  "0203::طرق التحليل الطيفي": { college: "applied", department: "science" },
  "0204::كيمياء الحفز والسطوح والغرويات": { college: "applied", department: "science" },
  "0405::كيمياء معالجة المياه": { college: "applied", department: "science" },
  "0011::اللغة الإنجليزية A2": { college: "applied", department: "languages" },
  "0012::اللغة الإنجليزية B1": { college: "applied", department: "languages" },
  "0105::الإنجليزية في سوق العمل": { college: "applied", department: "languages" },
  "0115::محاسبة الزكاة والضريبة 2": { college: "applied", department: "accounting" },
  "0201::مبادئ التسويق": { college: "applied", department: "business" },
  "0103::أساسيات الشبكات": { college: "applied", department: "networks" },
  "0104::صيانة الحاسب الآلي": { college: "applied", department: "networks" },
  "0105::التوجيه والتحويل 1": { college: "applied", department: "networks" },
  "0207::مراقبة وصيانة الشبكات": { college: "applied", department: "networks" },
  "0210::أنظمة تشغيل الشبكات": { college: "applied", department: "networks" },
  "0212::بروتوكولات الشبكات الواسعة": { college: "applied", department: "networks" },
  "0213::توصيل الشبكات المحلية": { college: "applied", department: "networks" },
  "0216::أمن شبكات الحاسب": { college: "applied", department: "networks" },
  "0294::تدريب ميداني": { college: "applied", department: "networks" },
  "0295::تدريب ميداني 2": { college: "applied", department: "networks" },
  "0296::مشروع تخرج": { college: "applied", department: "networks" },
  "0297::تدريب ميداني": { college: "applied", department: "networks" },
  "0299::تدريب ميداني": { college: "applied", department: "networks" },
  "0106::تطبيقات الحاسب المتقدمة": { college: "applied", department: "programming" },
  "0115::أساسيات البرمجة": { college: "applied", department: "programming" },
  "0116::تطبيقات الحاسب": { college: "applied", department: "programming" },
  "0117::رياضيات الحاسب": { college: "applied", department: "programming" },
  "0122::البرمجة 1": { college: "applied", department: "programming" },
  "0130::مقدمة لقواعد البيانات": { college: "applied", department: "programming" },
  "0132::أساسيات قواعد البيانات": { college: "applied", department: "programming" },
  "0133::البرمجة بلغة البايثون": { college: "applied", department: "programming" },
  "0135::تصميم وبرمجة الويب": { college: "applied", department: "programming" },
  "0210::برمجة انترنت": { college: "applied", department: "programming" },
  "0211::برمجة انترنت متقدم": { college: "applied", department: "programming" },
  "0220::برمجة 2": { college: "applied", department: "programming" },
  "0221::برمجة 3": { college: "applied", department: "programming" },
  "0230::تصميم قواعد البيانات": { college: "applied", department: "programming" },
  "0231::برمجة قواعد بيانات": { college: "applied", department: "programming" },
  "0242::إدارة نظم التشغيل": { college: "applied", department: "programming" },
  "0262::اتجاهات حديثة في تقنية المعلومات": { college: "applied", department: "programming" },
  "0291::مشروع التخرج": { college: "applied", department: "programming" },
  "0296::تدريب ميداني": { college: "applied", department: "programming" },
  "0101::مبادئ المحاسبة المالية": { college: "applied", department: "accounting" },
  "0104::المحاسبة الحكومية": { college: "applied", department: "accounting" },
  "0106::ضريبة القيمة المضافة": { college: "applied", department: "accounting" },
  "0107::المحاسبة في المنشآت العامة والمنشآت غير الربحية": { college: "applied", department: "accounting" },
  "0109::محاسبة الزكاة": { college: "applied", department: "accounting" },
  "0213::استخدام الحاسب في المحاسبة": { college: "applied", department: "accounting" },
  "0215::تحليل القوائم المالية": { college: "applied", department: "accounting" },
  "0216::المراجعة الخارجية": { college: "applied", department: "accounting" },
  "0217::المحاسبة المتوسطة 1": { college: "applied", department: "accounting" },
  "0218::المحاسبة المتوسطة 2": { college: "applied", department: "accounting" },
  "0219::مبادئ محاسبة التكاليف والإدارية": { college: "applied", department: "accounting" },
  "0220::المراجعة الداخلية": { college: "applied", department: "accounting" },
  "0290::مشروع تخرج": { college: "applied", department: "accounting" },
  "0291::تدريب ميداني": { college: "applied", department: "accounting" },
  "0293::تدريب ميداني 1": { college: "applied", department: "accounting" },
  "0102::المهارات المهنية": { college: "applied", department: "languages" },
  "0101::إدارة الموارد البشرية": { college: "applied", department: "hr" },
  "0102::تخطيط وتوظيف الموارد البشرية": { college: "applied", department: "hr" },
  "0103::الأنظمة القانونية للموارد البشرية": { college: "applied", department: "hr" },
  "0104::إدارة الرواتب والتعويضات": { college: "applied", department: "hr" },
  "0205::تحليل وتصميم الوظائف": { college: "applied", department: "hr" },
  "0211::إدارة الأداء الوظيفي": { college: "applied", department: "hr" },
  "0212::تطبيقات الحاسب الآلي في إدارة الموارد البشرية": { college: "applied", department: "hr" },
  "0112::نظم المعلومات الإدارية": { college: "applied", department: "business" },
  "0101::مبادئ التسويق": { college: "applied", department: "business" },
  "0208::بحوث التسويق": { college: "applied", department: "business" },
  "0201::الأسواق والمؤسسات المالية": { college: "applied", department: "finance" },
  "0207::التطوير الآمن للبرمجيات": { college: "applied", department: "cyber" },
  "0207::أساسيات الحوسبة السحابية": { college: "applied", department: "programming" },
  "0233::إدارة قواعد البيانات": { college: "applied", department: "programming" },
  "0250::تحليل وتصميم النظم": { college: "applied", department: "programming" },
  "0299::مشروع تخرج": { college: "applied", department: "programming" },
  "0106::محاسبة الضرائب 2": { college: "applied", department: "accounting" },
  "0109::محاسبة الزكاة والضريبة 1": { college: "applied", department: "accounting" },
  "0190::تدريب ميداني": { college: "applied", department: "accounting" },
  "0209::مبادئ المحاسبة 2": { college: "applied", department: "accounting" },
  "0212::المراجعة الداخلية وحوكمة الشركات": { college: "applied", department: "accounting" },
  "0214::المحاسبة التطبيقية": { college: "applied", department: "accounting" },
  "0294::تدريب ميداني 1": { college: "applied", department: "hr" },
"1001::القرآن الكريم": { college: "quran", department: "quran_recitation" },
  "1101::التلاوة والحفظ 1": { college: "quran", department: "quran_recitation" },
  "1102::التجويد 1": { college: "quran", department: "qiraat" },
  "1103::التلاوة والحفظ 2": { college: "quran", department: "quran_recitation" },
  "1116::القرآن الكريم 1": { college: "quran", department: "quran_recitation" },
  "1117::تفسير آيات الأحكام 1": { college: "quran", department: "tafsir" },
  "1120::علوم القرآن 1": { college: "quran", department: "tafsir" },
  "1151::القرآن الكريم 2": { college: "quran", department: "quran_recitation" },
  "1152::تفسير آيات الأحكام 2": { college: "quran", department: "tafsir" },
  "118::تلاوة القرآن 1": { college: "quran", department: "quran_recitation" },
  "1204::التلاوة والحفظ 3": { college: "quran", department: "quran_recitation" },
  "1205::التلاوة والحفظ 4": { college: "quran", department: "quran_recitation" },
  "1216::القرآن الكريم 3": { college: "quran", department: "quran_recitation" },
  "1217::تفسير آيات الأحكام 3": { college: "quran", department: "tafsir" },
  "1218::علوم القرآن": { college: "quran", department: "tafsir" },
  "1221::علوم القرآن 2": { college: "quran", department: "tafsir" },
  "123::تلاوة القرآن 3": { college: "quran", department: "quran_recitation" },
  "124::تلاوة القرآن 4": { college: "quran", department: "quran_recitation" },
  "1240::تفسير آيات الاعتقاد 1": { college: "quran", department: "tafsir" },
  "125::تلاوة القرآن 5": { college: "quran", department: "quran_recitation" },
  "1251::القرآن الكريم 4": { college: "quran", department: "quran_recitation" },
  "127::توجيه القراءات": { college: "quran", department: "qiraat" },
  "1306::التلاوة والحفظ 5": { college: "quran", department: "quran_recitation" },
  "1312::مدخل إلى علم القراءات": { college: "quran", department: "qiraat" },
  "1313::التجويد 2": { college: "quran", department: "qiraat" },
  "1314::التلاوة والحفظ 6": { college: "quran", department: "quran_recitation" },
  "1315::علوم القرآن 3": { college: "quran", department: "tafsir" },
  "1316::أصول القراءات السبع": { college: "quran", department: "qiraat" },
  "1317::تفسير آيات الاعتقاد 2": { college: "quran", department: "tafsir" },
  "1318::تاريخ التفسير ومناهجه": { college: "quran", department: "tafsir" },
  "132::تلاوة القرآن 2": { college: "quran", department: "quran_recitation" },
  "1341::تفسير آيات الأحكام": { college: "quran", department: "tafsir" },
  "1342::تفسير آيات القيم والأخلاق والأداب": { college: "quran", department: "tafsir" },
  "1351::القرآن الكريم 5": { college: "quran", department: "quran_recitation" },
  "1352::القرآن الكريم 6": { college: "quran", department: "quran_recitation" },
  "1419::التلاوة والحفظ 7": { college: "quran", department: "quran_recitation" },
  "1420::علوم القرآن 4": { college: "quran", department: "tafsir" },
  "1421::إعجاز القرآن": { college: "quran", department: "tafsir" },
  "1422::أصول القراءات الثلاث": { college: "quran", department: "qiraat" },
  "1423::قواعد التفسير": { college: "quran", department: "tafsir" },
  "1424::أصول التفسير": { college: "quran", department: "tafsir" },
  "1425::تفسير آيات الاعتقاد 3": { college: "quran", department: "tafsir" },
  "1426::التفسير الموضوعي": { college: "quran", department: "tafsir" },
  "144::غريب القرآن": { college: "quran", department: "tafsir" },
  "1451::القرآن الكريم 7": { college: "quran", department: "quran_recitation" },
  "1456::القرآن الكريم 8": { college: "quran", department: "quran_recitation" },
  "146::مناهج المفسرين": { college: "quran", department: "tafsir" },
  "1493::خبرة ميدانية 2": { college: "quran", department: "quran_general" },
  "158::مشروع التخرج": { college: "quran", department: "quran_general" },
  "166::أصول القراءات": { college: "quran", department: "qiraat" },
  "167::التفسير العلمي": { college: "quran", department: "tafsir" },
  "174::التفسير الإجمالي": { college: "quran", department: "tafsir" },
  "176::إعجاز القرآن": { college: "quran", department: "tafsir" },
  "192::تاريخ التفسير": { college: "quran", department: "tafsir" },
  "1001::المهارات اللغوية": { college: "arabic", department: "arabic_general" },
  "1102::علم اللغة 1": { college: "arabic", department: "arabic_linguistics" },
  "1103::النحو 2": { college: "arabic", department: "arabic_grammar" },
  "1106::الدلالة والمعجم": { college: "arabic", department: "arabic_linguistics" },
  "1107::الصرف 1": { college: "arabic", department: "arabic_grammar" },
  "1116::النحو1": { college: "arabic", department: "arabic_grammar" },
  "1151::النحو 2": { college: "arabic", department: "arabic_grammar" },
  "1205::النحو 3": { college: "arabic", department: "arabic_grammar" },
  "1208::النحو 4": { college: "arabic", department: "arabic_grammar" },
  "1209::العروض": { college: "arabic", department: "arabic_prosody" },
  "1210::الصرف 2": { college: "arabic", department: "arabic_grammar" },
  "1214::علم اللغة 2": { college: "arabic", department: "arabic_linguistics" },
  "1216::النحو 3": { college: "arabic", department: "arabic_grammar" },
  "1311::النحو 5": { college: "arabic", department: "arabic_grammar" },
  "1313::النحو6": { college: "arabic", department: "arabic_grammar" },
  "1315::تاريخ النحو وأصوله": { college: "arabic", department: "arabic_grammar" },
  "1316::مدخل إلى علم اللغة الحاسوبي": { college: "arabic", department: "arabic_linguistics" },
  "1317::التطبيقات الصوتية": { college: "arabic", department: "arabic_linguistics" },
  "1319::المهارات الإعرابية": { college: "arabic", department: "arabic_grammar" },
  "1320::القضايا النحوية": { college: "arabic", department: "arabic_grammar" },
  "1321::الصرف 3": { college: "arabic", department: "arabic_grammar" },
  "1322::التطبيقات الدلالية": { college: "arabic", department: "arabic_linguistics" },
  "1326::التطبيقات الصرفية 1": { college: "arabic", department: "arabic_grammar" },
  "1327::البحث التطبيقي": { college: "arabic", department: "arabic_general" },
  "1330::صناعة المعجم": { college: "arabic", department: "arabic_linguistics" },
  "1332::الصرف": { college: "arabic", department: "arabic_grammar" },
  "1335::تطبيقات العروض والقافية": { college: "arabic", department: "arabic_prosody" },
  "1336::فقه اللغة": { college: "arabic", department: "arabic_linguistics" },
  "1337::النقد اللغوي": { college: "arabic", department: "arabic_linguistics" },
  "1340::البحث التطبيقي 1": { college: "arabic", department: "arabic_general" },
  "1342::المعالجة الآلية للغة العربية": { college: "arabic", department: "arabic_linguistics" },
  "1347::القافية وتطبيقاتها": { college: "arabic", department: "arabic_prosody" },
  "1419::المهارات الأعرابية 1": { college: "arabic", department: "arabic_grammar" },
  "1425::المهارات الأعرابية 2": { college: "arabic", department: "arabic_grammar" },
  "1428::فقة اللغة 1": { college: "arabic", department: "arabic_linguistics" },
  "1429::التطبيقات النحوية 1": { college: "arabic", department: "arabic_grammar" },
  "1430::التطبيقات النحوية": { college: "arabic", department: "arabic_grammar" },
  "1431::توصيف اللغة العربية": { college: "arabic", department: "arabic_linguistics" },
  "1432::فقة اللغة 2": { college: "arabic", department: "arabic_linguistics" },
  "1433::التطبيقات النحوية 2": { college: "arabic", department: "arabic_grammar" },
  "1434::التصويب اللغوي 1": { college: "arabic", department: "arabic_linguistics" },
  "1437::النقد اللغوي": { college: "arabic", department: "arabic_linguistics" },
  "1438::التطبيقات النحوية": { college: "arabic", department: "arabic_grammar" },
  "1439::الصرف 4": { college: "arabic", department: "arabic_grammar" },
  "1441::التصويب اللغوي 2": { college: "arabic", department: "arabic_linguistics" },
  "1443::التطبيقات الصرفية 2": { college: "arabic", department: "arabic_grammar" },
  "1447::مشروع التخرج": { college: "arabic", department: "arabic_general" },
  "1448::التدريب التعاوني": { college: "arabic", department: "arabic_general" },
  "1449::القافية وتطبيقاتها": { college: "arabic", department: "arabic_prosody" },
  "201::النحو التطبيقي": { college: "arabic", department: "arabic_grammar" },
  "2101::النحو التطبيقي 1": { college: "arabic", department: "arabic_grammar" },
  "2102::النحو التطبيقي 2": { college: "arabic", department: "arabic_grammar" },
  "245::علم اللغة 1": { college: "arabic", department: "arabic_linguistics" },
  "274::الصرف 3": { college: "arabic", department: "arabic_grammar" },
  "305::علم اللغة 3": { college: "arabic", department: "arabic_linguistics" },
  "325::الصرف 4": { college: "arabic", department: "arabic_grammar" },
  "376::علم اللغة 4": { college: "arabic", department: "arabic_linguistics" },
  "386::العروض 2": { college: "arabic", department: "arabic_prosody" },
  "407::علم اللغة 5": { college: "arabic", department: "arabic_linguistics" },
  "417::النحو 7": { college: "arabic", department: "arabic_grammar" },
  "458::الإحصاء اللغوي": { college: "arabic", department: "arabic_linguistics" },
  "468::تطبيقات نحوية": { college: "arabic", department: "arabic_grammar" },
  "478::علم اللغة 6": { college: "arabic", department: "arabic_linguistics" },
  "1001::العقيدة": { college: "usul_uddin", department: "aqeedah" },
  "1101::توحيد المعرفة والإثبات": { college: "usul_uddin", department: "aqeedah" },
  "1102::توحيد القصد والطلب": { college: "usul_uddin", department: "aqeedah" },
  "1121::فرق 1": { college: "usul_uddin", department: "aqeedah" },
  "115::الأصول العقدية لدعوة الشيخ محمد بن عبدالوهاب": { college: "usul_uddin", department: "aqeedah" },
  "1151::العقيدة 1": { college: "usul_uddin", department: "aqeedah" },
  "1203::النبوة": { college: "usul_uddin", department: "aqeedah" },
  "1204::القدر واليوم الآخر": { college: "usul_uddin", department: "aqeedah" },
  "1220::الأمن الفكري": { college: "usul_uddin", department: "aqeedah" },
  "1251::العقيدة 2": { college: "usul_uddin", department: "aqeedah" },
  "1305::مسائل عقدية 1": { college: "usul_uddin", department: "aqeedah" },
  "1310::أصول الرد على المخالفين في توحيد المعرفة والاثبات": { college: "usul_uddin", department: "aqeedah" },
  "1311::أصول الرد على المخالفين في توحيد القصد والطلب": { college: "usul_uddin", department: "aqeedah" },
  "1312::قواعد في الأسماء والصفات": { college: "usul_uddin", department: "aqeedah" },
  "1313::مسائل عقدية 2": { college: "usul_uddin", department: "aqeedah" },
  "1314::فرق 2": { college: "usul_uddin", department: "aqeedah" },
  "1315::المذاهب والتيارات المعاصرة 2": { college: "usul_uddin", department: "aqeedah" },
  "1316::أديان 2": { college: "usul_uddin", department: "aqeedah" },
  "1317::الجدل والمنطق": { college: "usul_uddin", department: "aqeedah" },
  "1331::المذاهب والتيارات المعاصرة 1": { college: "usul_uddin", department: "aqeedah" },
  "1341::أديان 1": { college: "usul_uddin", department: "aqeedah" },
  "1351::العقيدة 3": { college: "usul_uddin", department: "aqeedah" },
  "1418::أصول الرد على المخالفين في توحيد الأسماء والصفات": { college: "usul_uddin", department: "aqeedah" },
  "1419::أصول الرد على المخالفين في القدر واليوم الآخر": { college: "usul_uddin", department: "aqeedah" },
  "1420::أصول الرد على المخالفين في مسائل الإيمان والصحابة والإمامة": { college: "usul_uddin", department: "aqeedah" },
  "1421::النوازل العقدية": { college: "usul_uddin", department: "aqeedah" },
  "1422::فرق 3": { college: "usul_uddin", department: "aqeedah" },
  "1423::الفلاسفة وأهل الكلام": { college: "usul_uddin", department: "aqeedah" },
  "1424::المذاهب والتيارات المعاصرة 3": { college: "usul_uddin", department: "aqeedah" },
  "1425::أديان 3": { college: "usul_uddin", department: "aqeedah" },
  "1456::الأديان والمذاهب والفرق": { college: "usul_uddin", department: "aqeedah" },
  "1493::خبرة ميدانية 2 (العقيدة)": { college: "usul_uddin", department: "aqeedah" },
  "158::مشروع التخرج (العقيدة)": { college: "usul_uddin", department: "aqeedah" },
  "177::الجمع بين الشرع والقدر": { college: "usul_uddin", department: "aqeedah" },
  "184::فرق باطنية": { college: "usul_uddin", department: "aqeedah" },
  "193::أديان": { college: "usul_uddin", department: "aqeedah" },
  "195::تيارات إلحادية": { college: "usul_uddin", department: "aqeedah" },
};

const VALID_COLLEGE_IDS = new Set<string>(Object.keys(COLLEGE_LABEL_BY_ID));
const VALID_DEPARTMENT_IDS = new Set<string>(Object.keys(DEPARTMENT_LABEL_BY_ID));

export function resolveCourseTaxonomy(
  course: Pick<BankCourse, 'code' | 'title' | 'college' | 'department'>
): CourseTaxonomy {
  const rawCollege = course.college?.trim();
  const rawDept = course.department?.trim();
  if (
    rawCollege &&
    rawDept &&
    VALID_COLLEGE_IDS.has(rawCollege) &&
    VALID_DEPARTMENT_IDS.has(rawDept)
  ) {
    return {
      college: rawCollege as CollegeId,
      department: rawDept as DepartmentId,
    };
  }

  const mapped = COURSE_TAXONOMY_BY_KEY[getCourseKey(course)];
  if (mapped) return mapped;

  if (rawCollege && VALID_COLLEGE_IDS.has(rawCollege)) {
    return { college: rawCollege as CollegeId, department: 'other' };
  }

  if (/^[67]\d{3}/.test(course.code)) {
    return { college: 'sharia', department: 'sharia_general' };
  }
  if (/^0/.test(course.code)) {
    return { college: 'applied', department: 'other' };
  }
  return { college: 'other', department: 'other' };
}

export function getCourseCollegeLabel(
  course: Pick<BankCourse, 'code' | 'title' | 'college' | 'department'>
): string {
  const custom = course.college?.trim();
  if (custom && !VALID_COLLEGE_IDS.has(custom)) return custom;
  return COLLEGE_LABEL_BY_ID[resolveCourseTaxonomy(course).college];
}

export function getCourseDepartmentLabel(
  course: Pick<BankCourse, 'code' | 'title' | 'college' | 'department'>
): string {
  const custom = course.department?.trim();
  if (custom && !VALID_DEPARTMENT_IDS.has(custom)) return custom;
  return DEPARTMENT_LABEL_BY_ID[resolveCourseTaxonomy(course).department];
}
