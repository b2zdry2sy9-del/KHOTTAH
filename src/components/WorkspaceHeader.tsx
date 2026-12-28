import React, { useEffect, useRef, useState } from 'react';
import {
  Download,
  GraduationCap,
  HelpCircle,
  Home,
  Link2,
  Lock,
  MoreHorizontal,
  RotateCcw,
  UploadCloud,
  Users,
} from 'lucide-react';
import type { CampusType } from '../types/schedule';
import type { AppThemeId } from '../themes';
import { KhuttaLogo } from './KhuttaLogo';
import { PWAInstallButton } from './PWAInstallButton';
import { ThemeSwitcher } from './ThemeSwitcher';

interface WorkspaceHeaderProps {
  isOwnerMode: boolean;
  coursesCount: number;
  selectedCampus: CampusType;
  confirmingReset: boolean;
  accentTheme: AppThemeId;
  darkMode: boolean;
  onRevisitWelcome: () => void;
  onOpenBannerImport: () => void;
  onExportJson: () => void;
  onOpenInstructors: () => void;
  onOpenStudyPlan: () => void;
  onRequestReset: () => void;
  onConfirmReset: () => void;
  onCancelReset: () => void;
  onOpenOnboarding: () => void;
  onLockOwnerMode: () => void;
  onChangeCampus: (campus: CampusType) => void;
  onOpenAiConnect: () => void;
  onChangeAccentTheme: (theme: AppThemeId) => void;
  onToggleDarkMode: () => void;
}

export const WorkspaceHeader: React.FC<WorkspaceHeaderProps> = ({
  isOwnerMode,
  coursesCount,
  selectedCampus,
  confirmingReset,
  accentTheme,
  darkMode,
  onRevisitWelcome,
  onOpenBannerImport,
  onExportJson,
  onOpenInstructors,
  onOpenStudyPlan,
  onRequestReset,
  onConfirmReset,
  onCancelReset,
  onOpenOnboarding,
  onLockOwnerMode,
  onChangeCampus,
  onOpenAiConnect,
  onChangeAccentTheme,
  onToggleDarkMode,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const runMenuAction = (action: () => void) => {
    setMenuOpen(false);
    action();
  };

  return (
    <header className="no-print sticky top-0 z-30 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xs">
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-3 sm:gap-6">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={onRevisitWelcome}
          title="العودة إلى صفحة المقدمة"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 group cursor-pointer text-right"
        >
          <KhuttaLogo className="w-8 h-8 rounded-lg shadow-xs group-hover:scale-[1.03] transition-transform" />
          <span className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            خُطّة
          </span>
        </button>

        {/* Zone 2: Primary Planning Views */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden md:flex items-center gap-1 text-[13px] font-semibold text-slate-600 dark:text-slate-300"
        >
          <button
            id="instructors-nav-btn"
            type="button"
            onClick={onOpenInstructors}
            className="h-9 px-3 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            <Users className="w-4 h-4 text-teal-700 dark:text-teal-400" />
            <span>جدول المحاضرين</span>
          </button>
          <button
            id="study-plan-nav-btn"
            type="button"
            onClick={onOpenStudyPlan}
            className="h-9 px-3 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            <GraduationCap className="w-4 h-4 text-teal-700 dark:text-teal-400" />
            <span>الخطة الدراسية</span>
          </button>
        </nav>

        {/* Zone 3: Campus Switcher + Utilities */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <div
            id="campus-switcher-group"
            role="group"
            aria-label="اختيار الفرع"
            className="h-9 p-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 inline-flex items-center shrink-0"
          >
            {(
              [
                { id: 'male' as const, label: 'طلاب' },
                { id: 'female' as const, label: 'طالبات' },
              ]
            ).map((opt) => {
              const active = selectedCampus === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onChangeCampus(opt.id)}
                  className={`h-7.5 px-2.5 sm:px-3 rounded-md text-[11px] sm:text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'bg-teal-700 text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <PWAInstallButton compact />

          <button
            id="ai-connect-btn"
            type="button"
            onClick={onOpenAiConnect}
            title="ربط بكلود أو شات جي بي تي"
            aria-label="ربط الذكاء الاصطناعي"
            className="h-9 px-2.5 lg:px-3 rounded-lg border border-teal-200 dark:border-teal-800/80 bg-teal-50 dark:bg-teal-950/50 hover:bg-teal-100 dark:hover:bg-teal-900/50 text-teal-800 dark:text-teal-200 text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            <Link2 className="w-3.5 h-3.5 text-teal-700 dark:text-teal-300" />
            <span className="hidden lg:inline">ربط الذكاء الاصطناعي</span>
          </button>

          <ThemeSwitcher
            accentTheme={accentTheme}
            onChangeAccentTheme={onChangeAccentTheme}
            darkMode={darkMode}
            onToggleDarkMode={onToggleDarkMode}
            compact
          />

          {/* Consolidated More / Actions Menu */}
          <div ref={menuRef} className="relative">
            <button
              id="header-more-btn"
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-haspopup="menu"
              aria-label="المزيد من الخيارات"
              title="المزيد من الخيارات"
              className={`h-9 w-9 rounded-lg border inline-flex items-center justify-center transition-colors cursor-pointer ${
                menuOpen
                  ? 'border-teal-500 bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300'
                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200'
              }`}
            >
              <MoreHorizontal className="w-4 h-4" />
            </button>

            {menuOpen && (
              <div
                role="menu"
                aria-label="قائمة الخيارات الإضافية"
                className="absolute left-0 top-full mt-2 w-56 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-lg py-1.5 z-50 text-xs font-semibold text-slate-700 dark:text-slate-200"
              >
                {/* Mobile/tablet primary views */}
                <div className="md:hidden pb-1 mb-1 border-b border-slate-100 dark:border-slate-800">
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => runMenuAction(onOpenInstructors)}
                    className="w-full px-3.5 py-2.5 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2.5 text-right cursor-pointer"
                  >
                    <Users className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0" />
                    <span>جدول المحاضرين</span>
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => runMenuAction(onOpenStudyPlan)}
                    className="w-full px-3.5 py-2.5 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2.5 text-right cursor-pointer"
                  >
                    <GraduationCap className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0" />
                    <span>الخطة الدراسية</span>
                  </button>
                </div>

                {/* Owner Mode Controls */}
                {isOwnerMode && (
                  <div className="pb-1 mb-1 border-b border-slate-100 dark:border-slate-800">
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => runMenuAction(onOpenBannerImport)}
                      className="w-full px-3.5 py-2.5 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2.5 text-right cursor-pointer"
                    >
                      <UploadCloud className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0" />
                      <span>استيراد من بانر</span>
                    </button>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => runMenuAction(onExportJson)}
                      className="w-full px-3.5 py-2.5 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2.5 text-right cursor-pointer"
                    >
                      <Download className="w-4 h-4 text-slate-500 dark:text-slate-400 shrink-0" />
                      <span>نسخة احتياطية</span>
                    </button>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => runMenuAction(onLockOwnerMode)}
                      className="w-full px-3.5 py-2.5 text-amber-800 dark:text-amber-300 hover:bg-amber-50 dark:hover:bg-amber-950/40 flex items-center gap-2.5 text-right cursor-pointer"
                    >
                      <Lock className="w-4 h-4 shrink-0" />
                      <span>قفل وضع المالك</span>
                    </button>
                  </div>
                )}

                {/* Help & Navigation */}
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => runMenuAction(onOpenOnboarding)}
                  className="w-full px-3.5 py-2.5 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2.5 text-right cursor-pointer"
                >
                  <HelpCircle className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0" />
                  <span>دليل الاستخدام</span>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => runMenuAction(onRevisitWelcome)}
                  className="w-full px-3.5 py-2.5 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2.5 text-right cursor-pointer"
                >
                  <Home className="w-4 h-4 text-slate-500 dark:text-slate-400 shrink-0" />
                  <span>صفحة المقدمة</span>
                </button>

                {/* Destructive Action Separated */}
                {coursesCount > 0 && (
                  <div className="pt-1 mt-1 border-t border-slate-100 dark:border-slate-800">
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => runMenuAction(onRequestReset)}
                      className="w-full px-3.5 py-2.5 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 flex items-center gap-2.5 text-right cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4 shrink-0" />
                      <span>مسح الجدول بالكامل</span>
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {confirmingReset && (
        <div className="border-t border-rose-200 dark:border-rose-900/60 bg-rose-50/90 dark:bg-rose-950/40 px-4 sm:px-6 py-2.5">
          <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-rose-900 dark:text-rose-200">
              هل تريد مسح جميع المقررات المختارة وإعادة ضبط القيود؟
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onConfirmReset}
                className="h-8 px-3 rounded-md bg-rose-600 hover:bg-rose-700 text-white font-semibold whitespace-nowrap cursor-pointer"
              >
                نعم، امسح الجدول
              </button>
              <button
                type="button"
                onClick={onCancelReset}
                className="h-8 px-3 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 font-semibold whitespace-nowrap cursor-pointer"
              >
                إلغاء
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
