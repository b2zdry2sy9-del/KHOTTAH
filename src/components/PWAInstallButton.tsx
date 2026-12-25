import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Download,
  ExternalLink,
  Monitor,
  MoreVertical,
  PlusSquare,
  Share,
  Smartphone,
  X,
} from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  /** Compact header button hides text label on very narrow screens */
  compact?: boolean;
}

type GuideTab = 'ios' | 'android' | 'desktop';

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  compact = false,
}) => {
  const { isInstallable, isInstalled, isIOS, isAndroid, isInIframe, install } =
    usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);
  const [activeTab, setActiveTab] = useState<GuideTab>('ios');

  useEffect(() => {
    if (isIOS) setActiveTab('ios');
    else if (isAndroid) setActiveTab('android');
    else setActiveTab('desktop');
  }, [isIOS, isAndroid]);

  useEffect(() => {
    if (!showGuide) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowGuide(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showGuide]);

  // Hide completely only when already running as an installed standalone app
  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      const accepted = await install();
      if (accepted) return;
    }
    setShowGuide(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => void handleClick()}
        title="تثبيت التطبيق على جهازك"
        aria-label="تثبيت التطبيق"
        className="h-9 px-2.5 sm:px-3 rounded-lg border border-amber-300/90 dark:border-amber-700/80 bg-amber-50 dark:bg-amber-950/40 hover:bg-amber-100 dark:hover:bg-amber-900/40 text-amber-900 dark:text-amber-200 text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer shrink-0"
      >
        <Download className="w-3.5 h-3.5 text-amber-700 dark:text-amber-300 shrink-0" />
        <span className={compact ? 'hidden sm:inline' : ''}>تثبيت التطبيق</span>
      </button>

      {showGuide &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-slate-950/50 backdrop-blur-[2px] p-3 sm:p-4"
            onClick={() => setShowGuide(false)}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="pwa-install-title"
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm max-h-[90vh] overflow-y-auto rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 shadow-2xl space-y-4 mb-[env(safe-area-inset-bottom)]"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <img
                    src="/apple-touch-icon.png"
                    alt="خُطّة"
                    className="w-10 h-10 rounded-xl shadow-xs shrink-0"
                  />
                  <div>
                    <h3
                      id="pwa-install-title"
                      className="text-sm font-extrabold text-slate-900 dark:text-white"
                    >
                      إضافة «خُطّة» كتطبيق
                    </h3>
                    <p className="text-[11.5px] text-slate-500 dark:text-slate-400">
                      يفتح بشاشة كاملة ويعمل حتى بدون إنترنت
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowGuide(false)}
                  aria-label="إغلاق"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {isInIframe && (
                <div className="flex items-start gap-2 rounded-xl border border-amber-200 dark:border-amber-800/70 bg-amber-50/80 dark:bg-amber-950/30 px-3 py-2.5 text-[11.5px] text-amber-900 dark:text-amber-200 leading-relaxed">
                  <ExternalLink className="w-4 h-4 shrink-0 mt-0.5 text-amber-700 dark:text-amber-300" />
                  <span>
                    لتثبيت التطبيق بنجاح، افتح رابط الموقع مباشرة في متصفح سفاري أو كروم بدلاً من المعاينة المدمجة.
                  </span>
                </div>
              )}

              {/* Device tabs */}
              <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800/80 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setActiveTab('ios')}
                  className={`py-1.5 rounded-lg inline-flex items-center justify-center gap-1 transition-colors cursor-pointer ${
                    activeTab === 'ios'
                      ? 'bg-white dark:bg-slate-900 text-teal-800 dark:text-teal-300 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>آيفون</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('android')}
                  className={`py-1.5 rounded-lg inline-flex items-center justify-center gap-1 transition-colors cursor-pointer ${
                    activeTab === 'android'
                      ? 'bg-white dark:bg-slate-900 text-teal-800 dark:text-teal-300 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>أندرويد</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('desktop')}
                  className={`py-1.5 rounded-lg inline-flex items-center justify-center gap-1 transition-colors cursor-pointer ${
                    activeTab === 'desktop'
                      ? 'bg-white dark:bg-slate-900 text-teal-800 dark:text-teal-300 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  <Monitor className="w-3.5 h-3.5" />
                  <span>كمبيوتر</span>
                </button>
              </div>

              {activeTab === 'ios' && (
                <ol className="space-y-2.5 text-xs text-slate-700 dark:text-slate-200">
                  <li className="flex items-center gap-3 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200/80 dark:border-slate-800 p-3">
                    <span className="w-7 h-7 rounded-lg bg-teal-100 dark:bg-teal-900/50 text-teal-800 dark:text-teal-200 flex items-center justify-center shrink-0">
                      <Share className="w-4 h-4" />
                    </span>
                    <span className="leading-relaxed">
                      افتح الموقع في <strong>سفاري</strong> ثم اضغط على زر <strong>المشاركة</strong> في الأسفل.
                    </span>
                  </li>
                  <li className="flex items-center gap-3 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200/80 dark:border-slate-800 p-3">
                    <span className="w-7 h-7 rounded-lg bg-amber-100 dark:bg-amber-900/50 text-amber-800 dark:text-amber-200 flex items-center justify-center shrink-0">
                      <PlusSquare className="w-4 h-4" />
                    </span>
                    <span className="leading-relaxed">
                      مرّر للأسفل واختر <strong>إضافة إلى الشاشة الرئيسية</strong> ثم <strong>إضافة</strong>.
                    </span>
                  </li>
                </ol>
              )}

              {activeTab === 'android' && (
                <ol className="space-y-2.5 text-xs text-slate-700 dark:text-slate-200">
                  <li className="flex items-center gap-3 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200/80 dark:border-slate-800 p-3">
                    <span className="w-7 h-7 rounded-lg bg-teal-100 dark:bg-teal-900/50 text-teal-800 dark:text-teal-200 flex items-center justify-center shrink-0">
                      <MoreVertical className="w-4 h-4" />
                    </span>
                    <span className="leading-relaxed">
                      افتح الموقع في <strong>كروم</strong> ثم اضغط على زر القائمة (الثلاث نقاط) في الأعلى.
                    </span>
                  </li>
                  <li className="flex items-center gap-3 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200/80 dark:border-slate-800 p-3">
                    <span className="w-7 h-7 rounded-lg bg-amber-100 dark:bg-amber-900/50 text-amber-800 dark:text-amber-200 flex items-center justify-center shrink-0">
                      <Download className="w-4 h-4" />
                    </span>
                    <span className="leading-relaxed">
                      اختر <strong>تثبيت التطبيق</strong> أو <strong>الإضافة إلى الشاشة الرئيسية</strong>.
                    </span>
                  </li>
                </ol>
              )}

              {activeTab === 'desktop' && (
                <ol className="space-y-2.5 text-xs text-slate-700 dark:text-slate-200">
                  <li className="flex items-center gap-3 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200/80 dark:border-slate-800 p-3">
                    <span className="w-7 h-7 rounded-lg bg-teal-100 dark:bg-teal-900/50 text-teal-800 dark:text-teal-200 flex items-center justify-center shrink-0">
                      <Download className="w-4 h-4" />
                    </span>
                    <span className="leading-relaxed">
                      في <strong>كروم أو إيدج</strong> اضغط على أيقونة التثبيت في شريط العنوان أعلى المتصفح.
                    </span>
                  </li>
                  <li className="flex items-center gap-3 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200/80 dark:border-slate-800 p-3">
                    <span className="w-7 h-7 rounded-lg bg-amber-100 dark:bg-amber-900/50 text-amber-800 dark:text-amber-200 flex items-center justify-center shrink-0">
                      <Share className="w-4 h-4" />
                    </span>
                    <span className="leading-relaxed">
                      في <strong>سفاري على الماك</strong> افتح قائمة ملف ثم اختر <strong>إضافة إلى شريط التطبيقات</strong>.
                    </span>
                  </li>
                </ol>
              )}

              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="w-full h-10 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold transition-colors cursor-pointer"
              >
                تم، فهمت
              </button>
            </div>
          </div>,
          document.body
        )}
    </>
  );
};
