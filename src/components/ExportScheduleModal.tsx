import React, { useEffect, useRef, useState } from 'react';
import {
  X,
  ImageDown,
  Smartphone,
  Monitor,
  Check,
  Loader2,
} from 'lucide-react';
import type { GeneratedSchedule } from '../types/schedule';
import {
  ensureExportFontsReady,
  exportScheduleToPng,
  renderScheduleToCanvas,
  type ExportFormat,
  type ExportTheme,
} from '../utils/exportScheduleImage';

import { getAppTheme, type AppThemeId } from '../themes';

interface ExportScheduleModalProps {
  isOpen: boolean;
  onClose: () => void;
  schedule: GeneratedSchedule;
  scheduleNumber: number;
  totalSchedules: number;
  offDays: string[];
  appDarkMode: boolean;
  accentTheme: AppThemeId;
}

const EXPORT_PREFS_KEY = 'khutta_export_prefs_v1';

interface SavedExportPrefs {
  format: ExportFormat;
  theme: ExportTheme;
  showFinals: boolean;
  showCrns: boolean;
}

function loadExportPrefs(appDarkMode: boolean): SavedExportPrefs {
  try {
    const raw = localStorage.getItem(EXPORT_PREFS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<SavedExportPrefs>;
      if (
        (parsed.format === 'landscape' || parsed.format === 'wallpaper') &&
        (parsed.theme === 'light' ||
          parsed.theme === 'dark' ||
          parsed.theme === 'emerald')
      ) {
        return {
          format: parsed.format,
          theme: parsed.theme,
          showFinals:
            typeof parsed.showFinals === 'boolean' ? parsed.showFinals : true,
          showCrns:
            typeof parsed.showCrns === 'boolean' ? parsed.showCrns : false,
        };
      }
    }
  } catch {
    // ignore storage errors
  }
  return {
    format: 'wallpaper',
    theme: appDarkMode ? 'dark' : 'emerald',
    showFinals: true,
    showCrns: false,
  };
}

const THEME_OPTIONS: {
  id: ExportTheme;
  label: string;
  desc: string;
  swatchBg: string;
  swatchAccent: string;
  swatchBorder: string;
}[] = [
  {
    id: 'light',
    label: 'كلاسيكي فاتح',
    desc: 'أبيض نظيف للطباعة',
    swatchBg: 'bg-white',
    swatchAccent: 'bg-teal-700',
    swatchBorder: 'border-slate-300',
  },
  {
    id: 'dark',
    label: 'ليلي أنيق',
    desc: 'مريح للعين والشاشات',
    swatchBg: 'bg-slate-950',
    swatchAccent: 'bg-teal-400',
    swatchBorder: 'border-slate-700',
  },
  {
    id: 'emerald',
    label: 'زمردي أكاديمي',
    desc: 'هوية خُطّة الخاصة',
    swatchBg: 'bg-teal-50',
    swatchAccent: 'bg-amber-400',
    swatchBorder: 'border-teal-400',
  },
];

export const ExportScheduleModal: React.FC<ExportScheduleModalProps> = ({
  isOpen,
  onClose,
  schedule,
  scheduleNumber,
  totalSchedules,
  offDays,
  appDarkMode,
  accentTheme,
}) => {
  const activeAccent = getAppTheme(accentTheme);
  const initialPrefs = loadExportPrefs(appDarkMode);
  const [format, setFormat] = useState<ExportFormat>(initialPrefs.format);
  const [theme, setTheme] = useState<ExportTheme>(initialPrefs.theme);
  const [showFinals, setShowFinals] = useState<boolean>(
    initialPrefs.showFinals
  );
  const [showCrns, setShowCrns] = useState<boolean>(initialPrefs.showCrns);
  const [showLabel, setShowLabel] = useState<boolean>(true);
  const hasScheduleLabel = Boolean(schedule.label?.trim());
  const [exportState, setExportState] = useState<'idle' | 'exporting' | 'saved'>(
    'idle'
  );
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const previewCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // Persist prefs
  useEffect(() => {
    try {
      localStorage.setItem(
        EXPORT_PREFS_KEY,
        JSON.stringify({ format, theme, showFinals, showCrns })
      );
    } catch {
      // ignore storage errors
    }
  }, [format, theme, showFinals, showCrns]);

  // Close on Escape
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  // Re-render live preview canvas whenever options change
  useEffect(() => {
    if (!isOpen) return;
    let cancelled = false;

    const draw = async () => {
      await ensureExportFontsReady();
      if (cancelled || !previewCanvasRef.current) return;
      try {
        renderScheduleToCanvas(
          {
            schedule,
            scheduleNumber,
            totalSchedules,
            offDays,
            theme,
            accentTheme,
            format,
            showFinalsOnWallpaper: showFinals,
            showCrnsOnWallpaper: showCrns,
            scheduleLabel: schedule.label,
            showLabelOnExport: showLabel,
          },
          previewCanvasRef.current
        );
      } catch {
        // preview failure handled gracefully
      }
    };

    void draw();
    return () => {
      cancelled = true;
    };
  }, [
    isOpen,
    schedule,
    scheduleNumber,
    totalSchedules,
    offDays,
    theme,
    accentTheme,
    format,
    showFinals,
    showCrns,
    showLabel,
  ]);

  if (!isOpen) return null;

  const handleDownload = async () => {
    setErrorMsg(null);
    setExportState('exporting');
    try {
      await exportScheduleToPng({
        schedule,
        scheduleNumber,
        totalSchedules,
        offDays,
        theme,
        accentTheme,
        format,
        showFinalsOnWallpaper: showFinals,
        showCrnsOnWallpaper: showCrns,
        scheduleLabel: schedule.label,
        showLabelOnExport: showLabel,
      });
      setExportState('saved');
      setTimeout(() => setExportState('idle'), 2000);
    } catch {
      setExportState('idle');
      setErrorMsg('تعذر حفظ الصورة على هذا المتصفح. جرّب استخدام متصفح آخر أو الطباعة.');
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="export-modal-title"
      onClick={onClose}
      className="no-print fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-[2px] p-3 sm:p-5 flex items-center justify-center"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl max-h-[92vh] flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden"
      >
        {/* Header */}
        <div className="px-4 sm:px-6 py-3.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-9 h-9 rounded-lg bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800/60 text-teal-700 dark:text-teal-400 flex items-center justify-center shrink-0">
              <ImageDown className="w-4.5 h-4.5" />
            </span>
            <div className="min-w-0">
              <h2
                id="export-modal-title"
                className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white truncate"
              >
                تصدير الجدول كصورة أو خلفية شاشة
              </h2>
              <p className="text-[11.5px] text-slate-500 dark:text-slate-400 truncate">
                اختر المقاس والثيم المناسب وشاهد المعاينة المباشرة قبل التحميل
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق نافذة التصدير"
            className="p-2 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
          {/* Controls Column */}
          <div className="md:col-span-5 space-y-5">
            {/* Format Switcher */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-800 dark:text-slate-200">
                نوع الصورة
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setFormat('wallpaper')}
                  className={`p-3 rounded-xl border text-right space-y-1 transition-all cursor-pointer ${
                    format === 'wallpaper'
                      ? 'border-teal-600 dark:border-teal-400 bg-teal-50/70 dark:bg-teal-950/40 text-teal-950 dark:text-teal-100 ring-1 ring-teal-600/30'
                      : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950/40 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600'
                  }`}
                >
                  <Smartphone className="w-4 h-4 text-teal-700 dark:text-teal-400" />
                  <div className="text-xs font-extrabold">خلفية شاشة قفل</div>
                  <div className="text-[10.5px] opacity-75">
                    مقاس الجوال عمودي
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => setFormat('landscape')}
                  className={`p-3 rounded-xl border text-right space-y-1 transition-all cursor-pointer ${
                    format === 'landscape'
                      ? 'border-teal-600 dark:border-teal-400 bg-teal-50/70 dark:bg-teal-950/40 text-teal-950 dark:text-teal-100 ring-1 ring-teal-600/30'
                      : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950/40 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600'
                  }`}
                >
                  <Monitor className="w-4 h-4 text-teal-700 dark:text-teal-400" />
                  <div className="text-xs font-extrabold">جدول كامل أفقي</div>
                  <div className="text-[10.5px] opacity-75">
                    مع تفاصيل الشعب والمرجع
                  </div>
                </button>
              </div>
            </div>

            {/* Theme Picker */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-800 dark:text-slate-200">
                ثيم الصورة
              </label>
              <div className="space-y-2">
                {THEME_OPTIONS.map((opt) => {
                  const active = theme === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setTheme(opt.id)}
                      className={`w-full px-3.5 py-2.5 rounded-xl border flex items-center justify-between gap-3 text-right transition-all cursor-pointer ${
                        active
                          ? 'border-teal-600 dark:border-teal-400 bg-teal-50/70 dark:bg-teal-950/40 ring-1 ring-teal-600/30'
                          : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950/40 hover:border-slate-300 dark:hover:border-slate-600'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`w-9 h-9 rounded-lg border ${
                            opt.id === 'emerald'
                              ? `${activeAccent.swatchBgClass} ${activeAccent.swatchBorderClass}`
                              : `${opt.swatchBg} ${opt.swatchBorder}`
                          } flex items-end justify-end p-1 shrink-0 shadow-xs`}
                          aria-hidden="true"
                        >
                          <span
                            className={`w-4 h-2 rounded-xs ${
                              opt.id === 'emerald' ? '' : opt.swatchAccent
                            }`}
                            style={
                              opt.id === 'emerald'
                                ? { backgroundColor: activeAccent.swatchStart }
                                : undefined
                            }
                          />
                        </span>
                        <div className="min-w-0">
                          <div className="text-xs font-extrabold text-slate-900 dark:text-slate-100">
                            {opt.id === 'emerald'
                              ? activeAccent.exportLabel
                              : opt.label}
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400">
                            {opt.id === 'emerald'
                              ? 'متناسق مع ثيم الموقع المختار'
                              : opt.desc}
                          </div>
                        </div>
                      </div>
                      {active && (
                        <Check className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Extra export toggles */}
            {(format === 'wallpaper' || hasScheduleLabel) && (
              <div className="space-y-2.5 pt-2 border-t border-slate-200 dark:border-slate-800">
                {hasScheduleLabel && (
                  <label className="flex items-center justify-between gap-2 text-xs text-slate-700 dark:text-slate-300 cursor-pointer">
                    <span className="min-w-0 truncate">
                      إظهار اسم الجدول: <strong className="text-slate-900 dark:text-white">{schedule.label?.trim()}</strong>
                    </span>
                    <input
                      type="checkbox"
                      checked={showLabel}
                      onChange={(e) => setShowLabel(e.target.checked)}
                      className="w-4 h-4 accent-teal-700 rounded cursor-pointer shrink-0"
                    />
                  </label>
                )}
                {format === 'wallpaper' && (
                  <>
                    <label className="flex items-center justify-between gap-2 text-xs text-slate-700 dark:text-slate-300 cursor-pointer">
                      <span>إظهار مواعيد الاختبارات النهائية أسفل الخلفية</span>
                      <input
                        type="checkbox"
                        checked={showFinals}
                        onChange={(e) => setShowFinals(e.target.checked)}
                        className="w-4 h-4 accent-teal-700 rounded cursor-pointer shrink-0"
                      />
                    </label>
                    <label className="flex items-center justify-between gap-2 text-xs text-slate-700 dark:text-slate-300 cursor-pointer">
                      <span>إظهار الرقم المرجعي (CRN) داخل الحصص</span>
                      <input
                        type="checkbox"
                        checked={showCrns}
                        onChange={(e) => setShowCrns(e.target.checked)}
                        className="w-4 h-4 accent-teal-700 rounded cursor-pointer shrink-0"
                      />
                    </label>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                      تُترك مساحة آمنة في أعلى الخلفية لساعة الجوال وتاريخ اليوم حتى لا
                      تُغطّى أي محاضرة. (الساعة الظاهرة في المعاينة للتوضيح فقط ولن
                      تُحفظ في الصورة).
                    </p>
                  </>
                )}
              </div>
            )}

            {errorMsg && (
              <div className="rounded-lg border border-rose-200 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 px-3 py-2 text-xs text-rose-700 dark:text-rose-300">
                {errorMsg}
              </div>
            )}

            <button
              type="button"
              disabled={exportState === 'exporting'}
              onClick={() => void handleDownload()}
              className="w-full h-11 px-4 rounded-xl bg-teal-700 hover:bg-teal-800 disabled:opacity-60 text-white text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:cursor-wait"
            >
              {exportState === 'exporting' ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>جاري التجهيز...</span>
                </>
              ) : exportState === 'saved' ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>تم حفظ الصورة بنجاح</span>
                </>
              ) : (
                <>
                  <ImageDown className="w-4 h-4" />
                  <span>
                    {format === 'wallpaper'
                      ? 'تحميل خلفية الشاشة (PNG)'
                      : 'تحميل صورة الجدول (PNG)'}
                  </span>
                </>
              )}
            </button>
          </div>

          {/* Live Preview Column */}
          <div className="md:col-span-7 flex flex-col items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-slate-950/70 p-4 min-h-[340px]">
            <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-3">
              معاينة مباشرة {format === 'wallpaper' ? '(1170 × 2532)' : '(دقة عالية للطباعة)'}
            </div>

            {format === 'wallpaper' ? (
              <div className="relative w-full max-w-[260px] aspect-[1170/2532] rounded-[34px] border-[6px] border-slate-800 dark:border-slate-700 shadow-2xl overflow-hidden bg-slate-900">
                <canvas
                  ref={previewCanvasRef}
                  className="w-full h-full object-contain block"
                />
                {/* Preview-only translucent lock-screen clock guide (NOT in exported file) */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 top-[7%] flex flex-col items-center select-none ${
                    theme === 'dark' ? 'text-white/85' : 'text-slate-900/55'
                  }`}
                >
                  <div className="text-[10px] font-semibold tracking-wide opacity-80">
                    الأحد 17 يناير
                  </div>
                  <div className="text-[44px] font-extrabold leading-none tracking-tight tabular-nums">
                    9:41
                  </div>
                </div>
                {/* Home bar indicator guide */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 w-24 h-1 rounded-full ${
                    theme === 'dark' ? 'bg-white/40' : 'bg-slate-900/25'
                  }`}
                />
              </div>
            ) : (
              <div className="w-full rounded-lg overflow-hidden border border-slate-300/70 dark:border-slate-700 shadow-lg bg-white dark:bg-slate-900">
                <canvas
                  ref={previewCanvasRef}
                  className="w-full h-auto block"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
