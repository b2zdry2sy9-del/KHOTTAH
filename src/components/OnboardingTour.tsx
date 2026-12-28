import React, { useCallback, useEffect, useLayoutEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  BookOpen,
  SlidersHorizontal,
  Users,
  CalendarRange,
  GraduationCap,
  Link2,
  ArrowLeftRight,
  ChevronRight,
  ChevronLeft,
  X,
  Check,
} from 'lucide-react';

export const ONBOARDING_TOUR_STORAGE_KEY = 'khutta_onboarding_tour_done_v1';

interface TourStep {
  id: string;
  selectors: string[];
  title: string;
  description: string;
  tip?: string;
  missingTargetHint?: string;
  icon: React.FC<{ className?: string }>;
}

const TOUR_STEPS: TourStep[] = [
  {
    id: 'campus',
    selectors: ['#campus-switcher-group'],
    title: 'اختر فرع الطلاب أو الطالبات',
    description:
      'بدّل بين فرع الطلاب وفرع الطالبات من الشريط العلوي لتُعرض لك مقررات وشعب وجداول محاضرين فرعك فقط دون خلط.',
    tip: 'يُحفظ اختيارك تلقائياً على جهازك في الزيارات القادمة.',
    icon: ArrowLeftRight,
  },
  {
    id: 'constraints',
    selectors: ['#constraints-sidebar-card'],
    title: 'اضبط القيود والأوقات الشخصية',
    description:
      'حدد أيام الإجازة، وأوقات بداية ونهاية الدوام، وطريقة ترتيب الجداول المقترحة. كما يمكنك حجز أوقات شخصية مثل الاستراحة أو العمل لاستبعادها تلقائياً.',
    tip: 'على الجوال اضغط على عنوان «القيود والتفضيلات» لإظهار جميع الخيارات.',
    icon: SlidersHorizontal,
  },
  {
    id: 'courses',
    selectors: ['#courses-sidebar-card'],
    title: 'أضف مقرراتك من مخزن المقررات',
    description:
      'اضغط على زر «تصفح المقررات» لإضافة موادك من مخزن المقررات، ويمكنك تفعيل أو إيقاف أي مقرر، أو تثبيت شعبة معيّنة، أو استبعاد شعب محددة بنقرة واحدة.',
    tip: 'اضغط على أي مقرر في القائمة لعرض جميع شعبه واختيار المحاضر المفضّل.',
    icon: BookOpen,
  },
  {
    id: 'study-plan',
    selectors: ['#study-plan-nav-btn', '#study-plan-sidebar-btn'],
    title: 'تابع الخطة الدراسية للشريعة',
    description:
      'حدّد المواد التي أنهيتها لمتابعة ساعاتك المنجزة ومعرفة المقررات المتاحة لك حسب المتطلبات السابقة، مع إمكانية إضافة أي مقرر متاح مباشرة إلى جدولك.',
    icon: GraduationCap,
  },
  {
    id: 'instructors',
    selectors: ['#instructors-nav-btn', '#instructors-sidebar-btn'],
    title: 'تصفّح جدول المحاضرين',
    description:
      'ابحث عن أي محاضر بالاسم أو المقرر أو رقم الشعبة، وشاهد جدوله الأسبوعي الكامل حسب الفرع المختار مع إمكانية إضافة المقرر أو تثبيت شعبته مباشرة.',
    icon: Users,
  },
  {
    id: 'navigator',
    selectors: ['#schedule-navigator-bar', '#export-schedule-btn'],
    title: 'تنقّل بين الجداول واحفظ جدولك واختباراتك',
    description:
      'بعد توليد الجداول قلّب بينها باستخدام الأسهم أو بالانتقال السريع لرقم الجدول واحفظ المفضلة، ثم انسخ أرقام الشعب أو صدّر جدولك كصورة عالية الجودة وأضف مواعيد الاختبارات إلى تقويم جوالك.',
    missingTargetHint:
      'سيظهر شريط التنقل وأزرار النسخ والتصدير تلقائياً فور إضافة مقرراتك وتوليد جدول.',
    tip: 'على الحاسوب يمكنك أيضاً استخدام أسهم لوحة المفاتيح للتنقل السريع بين الجداول.',
    icon: CalendarRange,
  },
  {
    id: 'ai-connect',
    selectors: ['#ai-connect-btn'],
    title: 'الربط بالذكاء الاصطناعي وإعادة الدليل',
    description:
      'يمكنك ربط خُطّة بمساعد الذكاء الاصطناعي لاقتراح وتطبيق أرقام الشعب مباشرة داخل جدولك حسب تفضيلاتك.',
    tip: 'يمكنك إعادة فتح دليل الاستخدام في أي وقت من الشريط العلوي على الحاسوب أو من أسفل الصفحة على الجوال.',
    icon: Link2,
  },
];

interface TargetRect {
  top: number;
  left: number;
  width: number;
  height: number;
}

interface OnboardingTourProps {
  isOpen: boolean;
  onComplete: () => void;
}

function findVisibleTarget(selectors: string[]): HTMLElement | null {
  for (const selector of selectors) {
    const el = document.querySelector(selector);
    if (el instanceof HTMLElement) {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        return el;
      }
    }
  }
  return null;
}

export const OnboardingTour: React.FC<OnboardingTourProps> = ({
  isOpen,
  onComplete,
}) => {
  const [stepIndex, setStepIndex] = useState(0);
  const [targetRect, setTargetRect] = useState<TargetRect | null>(null);
  const [viewport, setViewport] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 1280,
    height: typeof window !== 'undefined' ? window.innerHeight : 720,
  });

  const step = TOUR_STEPS[stepIndex] ?? TOUR_STEPS[0];
  const isFirst = stepIndex === 0;
  const isLast = stepIndex === TOUR_STEPS.length - 1;

  const measureCurrentTarget = useCallback(() => {
    if (!isOpen) return;
    setViewport({ width: window.innerWidth, height: window.innerHeight });
    const el = findVisibleTarget(step.selectors);
    if (!el) {
      setTargetRect(null);
      return;
    }
    const r = el.getBoundingClientRect();
    const pad = 6;
    setTargetRect({
      top: Math.max(4, r.top - pad),
      left: Math.max(4, r.left - pad),
      width: Math.min(window.innerWidth - 8, r.width + pad * 2),
      height: Math.min(window.innerHeight - 8, r.height + pad * 2),
    });
  }, [isOpen, step.selectors]);

  useEffect(() => {
    if (isOpen) {
      setStepIndex(0);
    }
  }, [isOpen]);

  // Scroll the target element comfortably into view when step changes
  useEffect(() => {
    if (!isOpen) return;
    const el = findVisibleTarget(step.selectors);
    if (el) {
      const r = el.getBoundingClientRect();
      const isMobile = window.innerWidth < 640;
      const bottomMargin = isMobile ? 280 : 120;
      if (r.top < 76 || r.bottom > window.innerHeight - bottomMargin) {
        el.scrollIntoView({
          behavior: 'smooth',
          block: isMobile ? 'start' : 'center',
        });
      }
    }

    const t1 = window.setTimeout(measureCurrentTarget, 80);
    const t2 = window.setTimeout(measureCurrentTarget, 340);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [isOpen, stepIndex, step.selectors, measureCurrentTarget]);

  useLayoutEffect(() => {
    if (!isOpen) return;
    measureCurrentTarget();
    window.addEventListener('resize', measureCurrentTarget);
    window.addEventListener('scroll', measureCurrentTarget, true);
    return () => {
      window.removeEventListener('resize', measureCurrentTarget);
      window.removeEventListener('scroll', measureCurrentTarget, true);
    };
  }, [isOpen, measureCurrentTarget]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onComplete();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (isLast) {
          onComplete();
        } else {
          setStepIndex((i) => Math.min(TOUR_STEPS.length - 1, i + 1));
        }
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setStepIndex((i) => Math.max(0, i - 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, isLast, onComplete]);

  if (!isOpen) return null;

  const StepIcon = step.icon;
  const isMobile = viewport.width < 640;
  const cardWidth = Math.min(368, viewport.width - 24);
  const estimatedCardHeight = 260;
  const gap = 14;

  // Compute smart desktop card position around spotlight target
  let cardStyle: React.CSSProperties | undefined;
  if (!isMobile && targetRect) {
    const spaceRight = viewport.width - (targetRect.left + targetRect.width);
    const spaceLeft = targetRect.left;
    const spaceBelow = viewport.height - (targetRect.top + targetRect.height);
    const spaceAbove = targetRect.top;

    let top = 0;
    let left = 0;

    if (spaceBelow >= estimatedCardHeight + gap) {
      top = targetRect.top + targetRect.height + gap;
      left = targetRect.left + targetRect.width / 2 - cardWidth / 2;
    } else if (spaceAbove >= estimatedCardHeight + gap) {
      top = targetRect.top - estimatedCardHeight - gap;
      left = targetRect.left + targetRect.width / 2 - cardWidth / 2;
    } else if (spaceLeft >= cardWidth + gap) {
      left = targetRect.left - cardWidth - gap;
      top = Math.max(
        76,
        Math.min(targetRect.top + 16, viewport.height - estimatedCardHeight - 20)
      );
    } else if (spaceRight >= cardWidth + gap) {
      left = targetRect.left + targetRect.width + gap;
      top = Math.max(
        76,
        Math.min(targetRect.top + 16, viewport.height - estimatedCardHeight - 20)
      );
    } else {
      left = (viewport.width - cardWidth) / 2;
      top = Math.max(24, (viewport.height - estimatedCardHeight) / 2);
    }

    const clampedLeft = Math.max(
      16,
      Math.min(left, viewport.width - cardWidth - 16)
    );
    const clampedTop = Math.max(
      16,
      Math.min(top, viewport.height - estimatedCardHeight - 16)
    );

    cardStyle = {
      top: `${clampedTop}px`,
      left: `${clampedLeft}px`,
      width: `${cardWidth}px`,
    };
  }

  return createPortal(
    <div
      className="fixed inset-0 z-[110]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="onboarding-tour-title"
    >
      {/* Dimmed backdrop when no target rect is visible */}
      {!targetRect && (
        <div
          className="fixed inset-0 bg-slate-950/60 backdrop-blur-[1px] transition-opacity duration-200 cursor-pointer"
          onClick={onComplete}
        />
      )}

      {/* Spotlight cutout ring */}
      {targetRect && (
        <>
          <div
            className="fixed inset-0 cursor-pointer"
            onClick={onComplete}
            aria-hidden="true"
          />
          <div
            aria-hidden="true"
            style={{
              top: `${targetRect.top}px`,
              left: `${targetRect.left}px`,
              width: `${targetRect.width}px`,
              height: `${targetRect.height}px`,
              boxShadow: '0 0 0 9999px rgba(2, 6, 23, 0.58)',
            }}
            className="fixed rounded-xl ring-2 ring-teal-400 dark:ring-teal-300 pointer-events-none transition-all duration-300 ease-out"
          />
        </>
      )}

      {/* Instruction Card */}
      <div
        style={cardStyle}
        className={`fixed z-[111] rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden transition-all duration-300 ease-out ${
          isMobile || !targetRect
            ? isMobile
              ? 'inset-x-3 bottom-3 max-w-lg mx-auto'
              : 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[368px] max-w-[calc(100vw-24px)]'
            : ''
        }`}
      >
        {/* Top thin progress bar */}
        <div className="h-1 bg-slate-100 dark:bg-slate-800 w-full">
          <div
            style={{
              width: `${((stepIndex + 1) / TOUR_STEPS.length) * 100}%`,
            }}
            className="h-full bg-teal-600 dark:bg-teal-400 transition-all duration-300 ease-out"
          />
        </div>

        <div className="p-4 sm:p-5 space-y-3.5">
          {/* Header */}
          <div className="flex items-start justify-between gap-2.5">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-teal-50 dark:bg-teal-950/70 border border-teal-200/80 dark:border-teal-800 flex items-center justify-center shrink-0">
                <StepIcon className="w-4.5 h-4.5 text-teal-700 dark:text-teal-300" />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] font-semibold text-teal-700 dark:text-teal-400 tabular-nums">
                  الخطوة {stepIndex + 1} من {TOUR_STEPS.length}
                </div>
                <h3
                  id="onboarding-tour-title"
                  className="text-sm sm:text-[15px] font-bold text-slate-900 dark:text-white leading-snug"
                >
                  {step.title}
                </h3>
              </div>
            </div>

            <button
              type="button"
              onClick={onComplete}
              aria-label="تخطي الجولة التعريفية"
              className="h-7 w-7 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center shrink-0 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body */}
          <div className="space-y-2">
            <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed">
              {step.description}
            </p>
            {!targetRect && step.missingTargetHint && (
              <p className="text-[11px] font-medium text-amber-800 dark:text-amber-300 bg-amber-50/90 dark:bg-amber-950/40 border border-amber-200/80 dark:border-amber-800/70 rounded-lg px-2.5 py-1.5 leading-relaxed">
                {step.missingTargetHint}
              </p>
            )}
            {step.tip && (
              <p className="text-[11px] font-medium text-teal-800 dark:text-teal-300 bg-teal-50/80 dark:bg-teal-950/40 border border-teal-200/70 dark:border-teal-800/70 rounded-lg px-2.5 py-1.5 leading-relaxed">
                {step.tip}
              </p>
            )}
          </div>

          {/* Footer controls */}
          <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-100 dark:border-slate-800">
            {/* Step dots */}
            <div className="flex items-center gap-1.5">
              {TOUR_STEPS.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setStepIndex(idx)}
                  aria-label={`الانتقال إلى الخطوة ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    idx === stepIndex
                      ? 'w-5 bg-teal-700 dark:bg-teal-400'
                      : 'w-1.5 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-1.5">
              {isFirst ? (
                <button
                  type="button"
                  onClick={onComplete}
                  className="h-8 px-2.5 rounded-lg text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  تخطي
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
                  className="h-8 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 inline-flex items-center gap-0.5 cursor-pointer"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                  <span>السابق</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  if (isLast) {
                    onComplete();
                  } else {
                    setStepIndex((i) => Math.min(TOUR_STEPS.length - 1, i + 1));
                  }
                }}
                className="h-8 px-3.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
              >
                {isLast ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>ابدأ الآن</span>
                  </>
                ) : (
                  <>
                    <span>التالي</span>
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};
