import React, { useEffect, useMemo, useState } from 'react';
import {
  Search,
  X,
  Plus,
  Check,
  ChevronLeft,
  ChevronRight,
  User,
  Lock,
  BookOpen,
} from 'lucide-react';
import type { BankCourse, CampusType, Course } from '../types/schedule';
import {
  dayLabel,
  filterCoursesByCampus,
  formatCompactMeetings,
  formatMinutes,
  formatReadableDate,
  getCourseKey,
  getCourseSeatSummary,
  normalizeArabicName,
  parseSeatInfo,
  resolveColorClasses,
} from '../utils/scheduleEngine';
import {
  buildLiveInstructorContext,
  predictSectionInstructors,
} from '../utils/instructorPrediction';
import { PredictedInstructorBadge } from './PredictedInstructorBadge';
import {
  CATALOG_COLLEGE_STORAGE_KEY,
  COLLEGES,
  getCourseCollegeLabel,
  getCourseDepartmentLabel,
  resolveCourseTaxonomy,
  type CollegeId,
  type DepartmentId,
} from '../data/courseTaxonomy';
import { findPlanMetaForBankCourse } from '../data/shariaStudyPlan';

interface CourseCatalogModalProps {
  isOpen: boolean;
  onClose: () => void;
  courseBank: BankCourse[];
  activeCourses: Course[];
  onAddCourse: (bankCourse: BankCourse) => void;
  onRemoveCourse: (courseKey: string) => void;
  campus?: CampusType;
  onChangeCampus?: (campus: CampusType) => void;
}

type CollegeFilter = 'all' | CollegeId | 'added';
type LevelFilter = 'all' | 'undergrad' | 'grad';

function loadSavedCollegeFilter(): CollegeFilter {
  try {
    const saved = localStorage.getItem(CATALOG_COLLEGE_STORAGE_KEY);
    if (
      saved === 'all' ||
      saved === 'sharia' ||
      saved === 'usul_uddin' ||
      saved === 'quran' ||
      saved === 'arabic' ||
      saved === 'applied' ||
      saved === 'added'
    ) {
      return saved;
    }
  } catch {
    // ignore storage errors
  }
  return 'all';
}

export const CourseCatalogModal: React.FC<CourseCatalogModalProps> = ({
  isOpen,
  onClose,
  courseBank: fullCourseBank,
  activeCourses,
  onAddCourse,
  onRemoveCourse,
  campus,
  onChangeCampus,
}) => {
  const [search, setSearch] = useState('');
  const [collegeFilter, setCollegeFilter] = useState<CollegeFilter>(() =>
    loadSavedCollegeFilter()
  );
  const [departmentFilter, setDepartmentFilter] = useState<'all' | DepartmentId>(
    'all'
  );
  const [levelFilter, setLevelFilter] = useState<LevelFilter>('all');
  const [onlyOpenSeats, setOnlyOpenSeats] = useState(false);
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const [selectedInstructor, setSelectedInstructor] = useState('');
  const [selectedOnlyOpen, setSelectedOnlyOpen] = useState(false);

  const handleSelectCollege = (next: CollegeFilter) => {
    setCollegeFilter(next);
    setDepartmentFilter('all');
    if (
      next === 'applied' ||
      next === 'usul_uddin' ||
      next === 'quran' ||
      next === 'arabic'
    ) {
      setLevelFilter('all');
    }
    try {
      localStorage.setItem(CATALOG_COLLEGE_STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  };

  const courseBank = useMemo(
    () => (campus ? filterCoursesByCampus(fullCourseBank, campus) : fullCourseBank),
    [fullCourseBank, campus]
  );

  const campusCounts = useMemo(
    () => ({
      male: filterCoursesByCampus(fullCourseBank, 'male').length,
      female: filterCoursesByCampus(fullCourseBank, 'female').length,
    }),
    [fullCourseBank]
  );

  const liveInstructorCtx = useMemo(
    () => buildLiveInstructorContext(courseBank),
    [courseBank]
  );

  const selectedCourse = useMemo(
    () =>
      selectedKey
        ? courseBank.find((c) => getCourseKey(c) === selectedKey) ?? null
        : null,
    [courseBank, selectedKey]
  );

  useEffect(() => {
    if (selectedKey && !selectedCourse) {
      setSelectedKey(null);
    }
  }, [selectedKey, selectedCourse]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (selectedKey) {
          setSelectedKey(null);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose, selectedKey]);

  const addedKeySet = useMemo(
    () => new Set(activeCourses.map((c) => getCourseKey(c))),
    [activeCourses]
  );

  const taxonomyByKey = useMemo(() => {
    const map = new Map<string, { college: CollegeId; department: DepartmentId }>();
    for (const c of courseBank) {
      map.set(getCourseKey(c), resolveCourseTaxonomy(c));
    }
    return map;
  }, [courseBank]);

  const collegeCounts = useMemo(() => {
    const counts: Record<'all' | CollegeId | 'added', number> = {
      all: courseBank.length,
      sharia: 0,
      usul_uddin: 0,
      quran: 0,
      arabic: 0,
      applied: 0,
      other: 0,
      added: addedKeySet.size,
    };
    for (const c of courseBank) {
      const tax = taxonomyByKey.get(getCourseKey(c));
      if (tax) counts[tax.college]++;
    }
    return counts;
  }, [courseBank, taxonomyByKey, addedKeySet]);

  const activeCollegeMeta = useMemo(
    () =>
      collegeFilter !== 'all' &&
      collegeFilter !== 'added' &&
      collegeFilter !== 'other'
        ? COLLEGES.find((col) => col.id === collegeFilter) ?? null
        : null,
    [collegeFilter]
  );

  const departmentCounts = useMemo(() => {
    const counts: Record<string, number> = { all: 0 };
    if (!activeCollegeMeta) return counts;
    for (const c of courseBank) {
      const tax = taxonomyByKey.get(getCourseKey(c));
      if (!tax || tax.college !== activeCollegeMeta.id) continue;
      counts.all++;
      counts[tax.department] = (counts[tax.department] || 0) + 1;
    }
    return counts;
  }, [courseBank, taxonomyByKey, activeCollegeMeta]);

  const hasGradInScope = useMemo(() => {
    if (
      collegeFilter === 'applied' ||
      collegeFilter === 'usul_uddin' ||
      collegeFilter === 'quran' ||
      collegeFilter === 'arabic'
    ) {
      return false;
    }
    return courseBank.some((c) => {
      const tax = taxonomyByKey.get(getCourseKey(c));
      if (collegeFilter === 'added' && !addedKeySet.has(getCourseKey(c))) {
        return false;
      }
      if (
        (collegeFilter === 'sharia' || collegeFilter === 'other') &&
        tax?.college !== collegeFilter
      ) {
        return false;
      }
      if (departmentFilter !== 'all' && tax?.department !== departmentFilter) {
        return false;
      }
      return /^[67]\d{3}/.test(c.code);
    });
  }, [courseBank, collegeFilter, departmentFilter, taxonomyByKey, addedKeySet]);

  const filteredCourses = useMemo(() => {
    const rawQ = search.trim();
    const normQ = normalizeArabicName(rawQ);
    const lowerQ = rawQ.toLowerCase();

    return courseBank
      .filter((b) => {
        const key = getCourseKey(b);
        const tax = taxonomyByKey.get(key) ?? resolveCourseTaxonomy(b);
        const isGrad = /^[67]\d{3}/.test(b.code);

        if (collegeFilter === 'added') {
          if (!addedKeySet.has(key)) return false;
        } else if (collegeFilter !== 'all') {
          if (tax.college !== collegeFilter) return false;
          if (departmentFilter !== 'all' && tax.department !== departmentFilter) {
            return false;
          }
        }

        if (levelFilter === 'undergrad' && isGrad) return false;
        if (levelFilter === 'grad' && !isGrad) return false;

        if (onlyOpenSeats && !b.sections.some((s) => !s.isClosed)) {
          return false;
        }

        if (!rawQ) return true;

        if (b.code.toLowerCase().includes(lowerQ)) return true;
        if (normalizeArabicName(b.title).includes(normQ)) return true;
        if (
          normalizeArabicName(getCourseDepartmentLabel(b)).includes(normQ)
        ) {
          return true;
        }
        if (b.sections.some((s) => s.crn.includes(rawQ))) return true;
        if (
          b.sections.some((s) =>
            normalizeArabicName(s.instructor || '').includes(normQ)
          )
        ) {
          return true;
        }
        return false;
      })
      .sort((a, b) => {
        const aAdded = addedKeySet.has(getCourseKey(a)) ? 0 : 1;
        const bAdded = addedKeySet.has(getCourseKey(b)) ? 0 : 1;
        if (collegeFilter === 'all' && aAdded !== bAdded) return aAdded - bAdded;
        const aGrad = /^[67]\d{3}/.test(a.code) ? 1 : 0;
        const bGrad = /^[67]\d{3}/.test(b.code) ? 1 : 0;
        if (aGrad !== bGrad) return aGrad - bGrad;
        return a.code.localeCompare(b.code);
      });
  }, [
    courseBank,
    search,
    collegeFilter,
    departmentFilter,
    levelFilter,
    onlyOpenSeats,
    addedKeySet,
    taxonomyByKey,
  ]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="course-catalog-title"
      onClick={onClose}
      className="no-print fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-[2px] p-2.5 sm:p-5 flex items-center justify-center"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-5xl h-[88vh] flex flex-col rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden"
      >
        {/* Header */}
        <div className="px-4 sm:px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-9 h-9 rounded-lg bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800/60 text-teal-700 dark:text-teal-400 flex items-center justify-center shrink-0">
              <BookOpen className="w-4.5 h-4.5" />
            </span>
            <div className="min-w-0">
              <h2
                id="course-catalog-title"
                className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white truncate"
              >
                مخزن المقررات ({courseBank.length} مقرراً)
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                تصفح المقررات والمحاضرين والشعب وأضف ما يناسبك مباشرة إلى جدولك
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="h-9 px-3.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold whitespace-nowrap cursor-pointer"
            >
              تم ({addedKeySet.size} مضاف)
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="إغلاق مخزن المقررات"
              className="p-2 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body: Either Focused Single-Course Sections View OR Clean Courses Grid */}
        {selectedCourse ? (
          (() => {
            const cKey = getCourseKey(selectedCourse);
            const isAdded = addedKeySet.has(cKey);
            const colors = resolveColorClasses(selectedCourse.color);
            const openCount = selectedCourse.sections.filter(
              (s) => !s.isClosed
            ).length;
            const instructors = Array.from(
              new Set(
                selectedCourse.sections
                  .map((s) => s.instructor?.trim() || '')
                  .filter(Boolean)
              )
            );
            const visibleSections = selectedCourse.sections.filter((s) => {
              if (selectedOnlyOpen && s.isClosed) return false;
              if (
                selectedInstructor &&
                s.instructor?.trim() !== selectedInstructor
              ) {
                return false;
              }
              return true;
            });

            return (
              <div className="flex-1 flex flex-col min-h-0">
                {/* Single-Course Subheader */}
                <div className="px-4 sm:px-6 py-3.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 space-y-3 shrink-0">
                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedKey(null);
                        setSelectedInstructor('');
                        setSelectedOnlyOpen(false);
                      }}
                      className="h-9 px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-bold text-slate-800 dark:text-slate-100 inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                      <span>العودة إلى مخزن المقررات</span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        isAdded
                          ? onRemoveCourse(cKey)
                          : onAddCourse(selectedCourse)
                      }
                      className={`h-9 px-3.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        isAdded
                          ? 'border border-teal-300 dark:border-teal-700 bg-white dark:bg-slate-900 text-teal-700 dark:text-teal-300 hover:bg-rose-50 dark:hover:bg-rose-950/40 hover:text-rose-700 dark:hover:text-rose-300 hover:border-rose-300 dark:hover:border-rose-700'
                          : 'bg-teal-700 hover:bg-teal-800 text-white'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>مضاف في جدولك (إزالة)</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" />
                          <span>إضافة المقرر لجدولك</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="space-y-0.5 min-w-0">
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          className={`w-3 h-3 rounded-sm shrink-0 ${colors.badge}`}
                          aria-hidden="true"
                        />
                        <h3 className="text-base font-extrabold text-slate-900 dark:text-white truncate">
                          شعب: {selectedCourse.title}
                        </h3>
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                        {getCourseCollegeLabel(selectedCourse)} ·{' '}
                        {getCourseDepartmentLabel(selectedCourse)} · رمز{' '}
                        <span className="font-mono font-semibold text-slate-700 dark:text-slate-300">{selectedCourse.code}</span> · {openCount} مفتوحة من {selectedCourse.sections.length} شعبة
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      {instructors.length > 1 && (
                        <select
                          value={selectedInstructor}
                          onChange={(e) =>
                            setSelectedInstructor(e.target.value)
                          }
                          aria-label="تصفية حسب المحاضر"
                          className="h-9 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500/30"
                        >
                          <option value="">
                            جميع المحاضرين ({instructors.length})
                          </option>
                          {instructors.map((inst) => (
                            <option key={inst} value={inst}>
                              {inst}
                            </option>
                          ))}
                        </select>
                      )}

                      {openCount < selectedCourse.sections.length && (
                        <label className="h-9 px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 inline-flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer whitespace-nowrap">
                          <input
                            type="checkbox"
                            checked={selectedOnlyOpen}
                            onChange={(e) =>
                              setSelectedOnlyOpen(e.target.checked)
                            }
                            className="w-4 h-4 accent-teal-700 rounded cursor-pointer"
                          />
                          <span>المفتوحة فقط</span>
                        </label>
                      )}
                    </div>
                  </div>
                </div>

                {/* Dedicated Sections Grid */}
                <div className="flex-1 overflow-y-auto p-4 sm:p-6">
                  {visibleSections.length === 0 ? (
                    <div className="h-full min-h-[180px] flex items-center justify-center text-xs text-slate-500 dark:text-slate-400">
                      لا توجد شعب مطابقة للتصفية الحالية.
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {visibleSections.map((sec) => {
                        const seat = parseSeatInfo(sec.status, sec.isClosed);
                        return (
                          <div
                            key={sec.crn}
                            className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 p-3.5 text-xs space-y-2"
                          >
                            <div className="flex items-center justify-between gap-2 tabular-nums">
                              <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
                                <span className="font-mono text-sm">
                                  {sec.crn}
                                </span>
                                {sec.section && (
                                  <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                                    شعبة {sec.section}
                                  </span>
                                )}
                              </div>
                              {sec.isClosed ? (
                                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-rose-600 dark:text-rose-400">
                                  <Lock className="w-3 h-3" /> مغلقة
                                </span>
                              ) : seat ? (
                                <span
                                  className={`text-[11px] font-semibold ${
                                    seat.remaining <= 5
                                      ? 'text-amber-600 dark:text-amber-400'
                                      : 'text-emerald-600 dark:text-emerald-400'
                                  }`}
                                >
                                  {seat.remaining}/{seat.capacity} مقعد
                                </span>
                              ) : (
                                <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                                  مفتوحة
                                </span>
                              )}
                            </div>

                            {sec.instructor?.trim() ? (
                              <div className="flex items-center gap-1.5 text-[13px] font-bold text-slate-900 dark:text-slate-100">
                                <User className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400 shrink-0" />
                                <span>{sec.instructor.trim()}</span>
                              </div>
                            ) : (
                              (() => {
                                const origIdx = selectedCourse.sections.findIndex(
                                  (s) => s.crn === sec.crn
                                );
                                const preds = predictSectionInstructors(
                                  selectedCourse.code,
                                  selectedCourse.title,
                                  sec,
                                  liveInstructorCtx,
                                  origIdx >= 0 ? origIdx : undefined,
                                  3
                                );
                                return preds.length > 0 ? (
                                  <PredictedInstructorBadge
                                    predictions={preds}
                                    compact
                                  />
                                ) : null;
                              })()
                            )}

                            <div className="text-xs font-medium text-slate-700 dark:text-slate-200 tabular-nums leading-relaxed">
                              {formatCompactMeetings(sec.meetings)}
                            </div>

                            <div className="pt-1.5 border-t border-slate-200/70 dark:border-slate-800/70 text-[11.5px] font-medium text-slate-600 dark:text-slate-300 tabular-nums">
                              {sec.finals[0] ? (
                                <>
                                  فاينل: {dayLabel(sec.finals[0].day)}
                                  {sec.finals[0].date
                                    ? ` · ${formatReadableDate(
                                        sec.finals[0].date
                                      )}`
                                    : ''}{' '}
                                  · {formatMinutes(sec.finals[0].startMin)}–
                                  {formatMinutes(sec.finals[0].endMin)}
                                </>
                              ) : (
                                'فاينل: غير محدد'
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            );
          })()
        ) : (
          <>
            {/* Search & Filters Bar */}
            <div className="px-4 sm:px-6 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 space-y-3 shrink-0">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                {campus && onChangeCampus && (
                  <div
                    role="group"
                    aria-label="اختيار الفرع"
                    className="h-10 p-1 rounded-lg bg-slate-200/80 dark:bg-slate-800 inline-flex items-center shrink-0 tabular-nums"
                  >
                    {(
                      [
                        { id: 'male' as const, label: 'الطلاب', count: campusCounts.male },
                        { id: 'female' as const, label: 'الطالبات', count: campusCounts.female },
                      ]
                    ).map((opt) => {
                      const active = campus === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => onChangeCampus(opt.id)}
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
                  <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="ابحث باسم المقرر، القسم، الرمز، المحاضر، أو رقم الشعبة..."
                    className="w-full h-10 pr-10 pl-9 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-600"
                  />
                  {search && (
                    <button
                      type="button"
                      onClick={() => setSearch('')}
                      aria-label="مسح البحث"
                      className="absolute left-2.5 top-1/2 -translate-y-1/2 p-1 rounded text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <label className="h-10 px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 inline-flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer whitespace-nowrap shrink-0">
                  <input
                    type="checkbox"
                    checked={onlyOpenSeats}
                    onChange={(e) => setOnlyOpenSeats(e.target.checked)}
                    className="w-4 h-4 accent-teal-700 rounded cursor-pointer"
                  />
                  <span>ذات شعب مفتوحة فقط</span>
                </label>
              </div>

              {/* Level 1: College / Major selector */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-200/70 dark:bg-slate-800/80 overflow-x-auto max-w-full tabular-nums">
                  {(
                    [
                      { id: 'all' as const, label: `الكل (${collegeCounts.all})` },
                      ...COLLEGES.map((col) => ({
                        id: col.id,
                        label: `${col.label} (${collegeCounts[col.id]})`,
                      })),
                      ...(collegeCounts.other > 0
                        ? [
                            {
                              id: 'other' as const,
                              label: `تخصصات أخرى (${collegeCounts.other})`,
                            },
                          ]
                        : []),
                      {
                        id: 'added' as const,
                        label: `في جدولك (${collegeCounts.added})`,
                      },
                    ]
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => handleSelectCollege(tab.id)}
                      className={`px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        collegeFilter === tab.id
                          ? 'bg-white dark:bg-slate-900 text-teal-800 dark:text-teal-300 shadow-xs'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  {hasGradInScope && (
                    <div className="flex items-center gap-0.5 p-0.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[11px]">
                      {(
                        [
                          { id: 'all', label: 'الكل' },
                          { id: 'undergrad', label: 'بكالوريوس' },
                          { id: 'grad', label: 'دراسات عليا' },
                        ] as const
                      ).map((lv) => (
                        <button
                          key={lv.id}
                          type="button"
                          onClick={() => setLevelFilter(lv.id)}
                          className={`px-2 py-1 rounded-md font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                            levelFilter === lv.id
                              ? 'bg-teal-700 text-white'
                              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                          }`}
                        >
                          {lv.label}
                        </button>
                      ))}
                    </div>
                  )}
                  <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums whitespace-nowrap">
                    عرض {filteredCourses.length} من {courseBank.length} مقرر
                  </span>
                </div>
              </div>

              {/* Level 2: Departments belonging to selected College */}
              {activeCollegeMeta && (
                <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
                  <button
                    type="button"
                    onClick={() => setDepartmentFilter('all')}
                    className={`h-8 px-2.5 rounded-lg border text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer tabular-nums ${
                      departmentFilter === 'all'
                        ? 'border-teal-700 bg-teal-700 text-white'
                        : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    كل الأقسام ({departmentCounts.all || 0})
                  </button>
                  {activeCollegeMeta.departments
                    .filter((dept) => (departmentCounts[dept.id] || 0) > 0)
                    .map((dept) => {
                      const active = departmentFilter === dept.id;
                      return (
                        <button
                          key={dept.id}
                          type="button"
                          onClick={() => setDepartmentFilter(dept.id)}
                          className={`h-8 px-2.5 rounded-lg border text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer tabular-nums ${
                            active
                              ? 'border-teal-700 bg-teal-700 text-white'
                              : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                          }`}
                        >
                          {dept.label} ({departmentCounts[dept.id] || 0})
                        </button>
                      );
                    })}
                  {(departmentCounts.other || 0) > 0 && (
                    <button
                      type="button"
                      onClick={() => setDepartmentFilter('other')}
                      className={`h-8 px-2.5 rounded-lg border text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer tabular-nums ${
                        departmentFilter === 'other'
                          ? 'border-teal-700 bg-teal-700 text-white'
                          : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      أخرى ({departmentCounts.other})
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Uniform 2-Column Courses Grid (No Inline Section Mixing) */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6">
              {filteredCourses.length === 0 ? (
                <div className="h-full min-h-[220px] flex flex-col items-center justify-center text-center space-y-2.5 text-slate-500 dark:text-slate-400">
                  <BookOpen className="w-8 h-8 opacity-40" />
                  <div className="text-sm font-bold text-slate-800 dark:text-slate-200">
                    لا توجد مقررات مطابقة لبحثك
                  </div>
                  <p className="text-xs">
                    جرّب تعديل كلمة البحث أو إلغاء فلتر الشعب المفتوحة.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 items-stretch">
                  {filteredCourses.map((course) => {
                    const cKey = getCourseKey(course);
                    const isAdded = addedKeySet.has(cKey);
                    const colors = resolveColorClasses(course.color);
                    const openCount = course.sections.filter(
                      (s) => !s.isClosed
                    ).length;
                    const seatSummary = getCourseSeatSummary(course.sections);
                    const planMeta = findPlanMetaForBankCourse(course);
                    const instructors = Array.from(
                      new Set(
                        course.sections
                          .map((s) => s.instructor?.trim() || '')
                          .filter(Boolean)
                      )
                    );

                    return (
                      <div
                        key={cKey}
                        className={`rounded-xl border transition-colors flex flex-col justify-between ${
                          isAdded
                            ? 'border-teal-300 dark:border-teal-700/80 bg-teal-50/35 dark:bg-teal-950/25'
                            : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/40 hover:border-slate-300 dark:hover:border-slate-700'
                        }`}
                      >
                        <div className="p-4 flex items-start justify-between gap-3">
                          <div className="min-w-0 space-y-1.5">
                            <div className="flex items-center gap-2 min-w-0">
                              <span
                                className={`w-2.5 h-2.5 rounded-sm shrink-0 ${colors.badge}`}
                                aria-hidden="true"
                              />
                              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white truncate">
                                {course.title}
                              </h3>
                            </div>

                            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                              <span className="font-mono font-semibold text-slate-700 dark:text-slate-300">
                                {course.code}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span className="font-medium text-teal-800 dark:text-teal-300">
                                {getCourseDepartmentLabel(course)}
                              </span>
                              {planMeta && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span className="font-semibold text-slate-700 dark:text-slate-300">
                                    {planMeta.course.hours > 0
                                      ? `${planMeta.course.hours} س`
                                      : 'تدريب'}
                                    {planMeta.level ? ` · ف${planMeta.level}` : ''}
                                  </span>
                                </>
                              )}
                              <span aria-hidden="true">·</span>
                              <span>
                                {openCount} مفتوحة من {course.sections.length}{' '}
                                شعبة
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
                                    {seatSummary.remainingTotal} مقعد متاح
                                  </span>
                                </>
                              )}
                            </div>

                            {instructors.length > 0 && (
                              <div className="flex items-start gap-1.5 text-xs text-slate-700 dark:text-slate-300 pt-0.5">
                                <User className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400 shrink-0 mt-0.5" />
                                <span className="line-clamp-1 font-medium">
                                  {instructors.slice(0, 3).join(' · ')}
                                  {instructors.length > 3
                                    ? ` (+${instructors.length - 3})`
                                    : ''}
                                </span>
                              </div>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              isAdded
                                ? onRemoveCourse(cKey)
                                : onAddCourse(course)
                            }
                            className={`h-9 px-3 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                              isAdded
                                ? 'border border-teal-300 dark:border-teal-700 bg-white dark:bg-slate-900 text-teal-700 dark:text-teal-300 hover:bg-rose-50 dark:hover:bg-rose-950/40 hover:text-rose-700 dark:hover:text-rose-300 hover:border-rose-300 dark:hover:border-rose-700'
                                : 'bg-teal-700 hover:bg-teal-800 text-white'
                            }`}
                          >
                            {isAdded ? (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                <span>في جدولك</span>
                              </>
                            ) : (
                              <>
                                <Plus className="w-3.5 h-3.5" />
                                <span>إضافة</span>
                              </>
                            )}
                          </button>
                        </div>

                        <div className="px-4 py-2.5 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs">
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedKey(cKey);
                              setSelectedInstructor('');
                              setSelectedOnlyOpen(false);
                            }}
                            className="text-teal-700 dark:text-teal-400 hover:underline font-semibold inline-flex items-center gap-1 cursor-pointer"
                          >
                            <span>
                              عرض الشعب ({course.sections.length})
                            </span>
                            <ChevronLeft className="w-3.5 h-3.5" />
                          </button>
                          {(() => {
                            const sampleFinal = course.sections.find(
                              (s) => s.finals[0]
                            )?.finals[0];
                            if (!sampleFinal) return null;
                            return (
                              <span className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                                فاينل: {dayLabel(sampleFinal.day)}
                                {sampleFinal.date
                                  ? ` · ${formatReadableDate(sampleFinal.date)}`
                                  : ''}
                              </span>
                            );
                          })()}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};
