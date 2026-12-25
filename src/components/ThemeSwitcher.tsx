import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, Moon, Palette, Sun, X } from 'lucide-react';
import { APP_THEMES, type AppThemeId } from '../themes';

interface ThemeSwitcherProps {
  accentTheme: AppThemeId;
  onChangeAccentTheme: (theme: AppThemeId) => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  /** Compact header trigger hides text label on narrow screens */
  compact?: boolean;
}

const SWATCH_GRADIENT_CLASS: Record<AppThemeId, string> = {
  teal: 'bg-linear-to-br from-[#0D9488] to-[#0F766E]',
  navy: 'bg-linear-to-br from-[#2563EB] to-[#1E40AF]',
  violet: 'bg-linear-to-br from-[#7C3AED] to-[#5B21B6]',
  burgundy: 'bg-linear-to-br from-[#BE123C] to-[#881337]',
  stone: 'bg-linear-to-br from-[#57534E] to-[#292524]',
};

const ACTIVE_RING_CLASS: Record<AppThemeId, string> = {
  teal: 'border-[#0F766E] bg-[#F0FDFA] dark:bg-[#0B3534]/50 dark:border-[#2DD4BF]/70',
  navy: 'border-[#1D4ED8] bg-[#EFF6FF] dark:bg-[#172554]/60 dark:border-[#60A5FA]/70',
  violet: 'border-[#6D28D9] bg-[#F5F3FF] dark:bg-[#2E1065]/60 dark:border-[#A78BFA]/70',
  burgundy: 'border-[#9F1239] bg-[#FFF1F2] dark:bg-[#4C0519]/60 dark:border-[#FB7185]/70',
  stone: 'border-[#44403C] bg-[#F5F5F4] dark:bg-[#292524]/70 dark:border-[#A8A29E]/70',
};

const ACTIVE_CHECK_BG_CLASS: Record<AppThemeId, string> = {
  teal: 'bg-[#0F766E] text-white',
  navy: 'bg-[#1D4ED8] text-white',
  violet: 'bg-[#6D28D9] text-white',
  burgundy: 'bg-[#9F1239] text-white',
  stone: 'bg-[#44403C] text-white',
};

export const ThemeSwitcher: React.FC<ThemeSwitcherProps> = ({
  accentTheme,
  onChangeAccentTheme,
  darkMode,
  onToggleDarkMode,
  compact = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        title="تغيير المظهر وثيم الألوان"
        aria-label="المظهر"
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        className="h-9 px-2.5 sm:px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer shrink-0"
      >
        <Palette className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0" />
        <span className={compact ? 'hidden sm:inline' : ''}>المظهر</span>
      </button>

      {isOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="no-print fixed inset-0 z-[100] flex items-end sm:items-start justify-center sm:justify-end bg-slate-950/40 sm:bg-slate-950/15 backdrop-blur-[1px] sm:backdrop-blur-none p-3 sm:pt-[4.25rem] sm:pe-6"
            onClick={() => setIsOpen(false)}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="theme-switcher-title"
              onClick={(e) => e.stopPropagation()}
              className="w-full sm:w-[304px] max-h-[85vh] overflow-y-auto rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 shadow-2xl space-y-4 mb-[env(safe-area-inset-bottom)] sm:mb-0"
            >
              {/* Header */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Palette className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0" />
                  <h3
                    id="theme-switcher-title"
                    className="text-sm font-extrabold text-slate-900 dark:text-white"
                  >
                    المظهر وثيم الألوان
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="إغلاق قائمة المظهر"
                  className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Light / Dark Segmented Toggle */}
              <div className="space-y-1.5">
                <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                  الإضاءة
                </p>
                <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800/80">
                  <button
                    type="button"
                    onClick={() => {
                      if (darkMode) onToggleDarkMode();
                    }}
                    className={`h-9 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                      !darkMode
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                    }`}
                  >
                    <Sun className="w-3.5 h-3.5 text-amber-500" />
                    <span>نهاري</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (!darkMode) onToggleDarkMode();
                    }}
                    className={`h-9 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                      darkMode
                        ? 'bg-slate-900 text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Moon className="w-3.5 h-3.5 text-amber-400" />
                    <span>ليلي</span>
                  </button>
                </div>
              </div>

              {/* 5 Curated Accent Themes */}
              <div className="space-y-2">
                <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                  اللون الأساسي للموقع وخلفية الجوال
                </p>
                <div className="space-y-1.5">
                  {APP_THEMES.map((theme) => {
                    const isActive = accentTheme === theme.id;
                    return (
                      <button
                        key={theme.id}
                        type="button"
                        onClick={() => onChangeAccentTheme(theme.id)}
                        aria-pressed={isActive}
                        className={`w-full flex items-center justify-between gap-3 rounded-xl border px-3 py-2.5 text-right transition-colors cursor-pointer ${
                          isActive
                            ? ACTIVE_RING_CLASS[theme.id]
                            : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span
                            className={`w-7 h-7 rounded-lg shadow-xs shrink-0 ring-1 ring-black/10 dark:ring-white/10 ${SWATCH_GRADIENT_CLASS[theme.id]}`}
                            aria-hidden="true"
                          />
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-slate-900 dark:text-white leading-tight">
                              {theme.label}
                            </div>
                            <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                              {theme.desc}
                            </div>
                          </div>
                        </div>

                        {isActive && (
                          <span
                            className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${ACTIVE_CHECK_BG_CLASS[theme.id]}`}
                          >
                            <Check className="w-3 h-3" strokeWidth={3} />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Semantic Stability Note */}
              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed border-t border-slate-100 dark:border-slate-800 pt-2.5">
                تبقى ألوان التنبيهات والتعارضات والتوقعات غير الرسمية ثابتة دائماً لوضوح القراءة.
              </p>
            </div>
          </div>,
          document.body
        )}
    </>
  );
};
