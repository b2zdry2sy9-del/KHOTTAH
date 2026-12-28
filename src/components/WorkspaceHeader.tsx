import React from 'react';
import {
  Download,
  GraduationCap,
  HelpCircle,
  Link2,
  Lock,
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
  return (
    <header className="no-print sticky top-0 z-30 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xs">
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-3">
        <div className="flex items-center gap-3 xl:gap-4 min-w-0 flex-1">
          <button
            type="button"
            onClick={onRevisitWelcome}
            title="العودة إلى صفحة المقدمة"
            className="flex items-center gap-2 sm:gap-2.5 whitespace-nowrap shrink-0 group cursor-pointer text-right"
          >
            <KhuttaLogo className="w-8 h-8 rounded-lg shadow-xs group-hover:scale-[1.03] transition-transform" />
            <span className="flex items-baseline gap-2">
              <span className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                خُطّة
              </span>
              <span
                className={`${
                  isOwnerMode ? 'hidden 2xl:inline' : 'hidden xl:inline'
                } text-xs font-medium text-slate-500 dark:text-slate-400`}
              >
                منظم الجداول الجامعية
              </span>
            </span>
          </button>

          <nav className="hidden lg:flex items-center gap-0.5 text-xs font-semibold text-slate-600 dark:text-slate-300 min-w-0 overflow-hidden">
            {isOwnerMode && (
              <>
                <button
                  type="button"
                  onClick={onOpenBannerImport}
                  className="h-9 px-2 xl:px-2.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  <UploadCloud className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400" />
                  <span>استيراد من بانر</span>
                </button>
                <button
                  type="button"
                  onClick={onExportJson}
                  className="h-9 px-2 xl:px-2.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>نسخة احتياطية</span>
                </button>
              </>
            )}
            <button
              id="instructors-nav-btn"
              type="button"
              onClick={onOpenInstructors}
              className="h-9 px-2 xl:px-2.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              <Users className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400" />
              <span>جدول المحاضرين</span>
            </button>
            <button
              id="study-plan-nav-btn"
              type="button"
              onClick={onOpenStudyPlan}
              className="h-9 px-2 xl:px-2.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              <GraduationCap className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400" />
              <span>الخطة الدراسية</span>
            </button>
            <button
              type="button"
              onClick={onRequestReset}
              className="h-9 px-2 xl:px-2.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>مسح الجدول</span>
            </button>
            <button
              type="button"
              onClick={onOpenOnboarding}
              className="h-9 px-2 xl:px-2.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              <HelpCircle className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400" />
              <span>دليل الاستخدام</span>
            </button>
            <button
              type="button"
              onClick={onRevisitWelcome}
              className="h-9 px-2 xl:px-2.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              <span>المقدمة</span>
            </button>
          </nav>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {isOwnerMode && (
            <>
              <button
                type="button"
                onClick={onOpenBannerImport}
                className="lg:hidden h-9 px-2.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
              >
                <UploadCloud className="w-4 h-4" />
                <span className="hidden sm:inline">استيراد</span>
              </button>
              <button
                type="button"
                onClick={onLockOwnerMode}
                title="إغلاق وضع المالك والعودة لوضع الطالب"
                className="h-9 px-2.5 rounded-lg border border-amber-300 dark:border-amber-700/70 bg-amber-50 dark:bg-amber-950/40 hover:bg-amber-100 dark:hover:bg-amber-900/40 text-amber-800 dark:text-amber-200 text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer"
              >
                <Lock className="w-3.5 h-3.5" />
                <span className="hidden xl:inline">قفل وضع المالك</span>
              </button>
            </>
          )}
          {coursesCount > 0 && (
            <button
              type="button"
              onClick={onRequestReset}
              title="مسح الجدول"
              className="lg:hidden h-9 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold whitespace-nowrap inline-flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">مسح الجدول</span>
            </button>
          )}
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
            className="h-9 px-2.5 xl:px-3 rounded-lg border border-teal-200 dark:border-teal-800/80 bg-teal-50 dark:bg-teal-950/50 hover:bg-teal-100 dark:hover:bg-teal-900/50 text-teal-800 dark:text-teal-200 text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer"
          >
            <Link2 className="w-3.5 h-3.5 text-teal-700 dark:text-teal-300" />
            <span className="hidden xl:inline">ربط الذكاء الاصطناعي</span>
          </button>
          <ThemeSwitcher
            accentTheme={accentTheme}
            onChangeAccentTheme={onChangeAccentTheme}
            darkMode={darkMode}
            onToggleDarkMode={onToggleDarkMode}
            compact
          />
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
