import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Tag, X } from 'lucide-react';
import { APP_VERSION, CHANGELOG_ENTRIES } from '../version';

interface VersionBadgeProps {
  className?: string;
}

export const VersionBadge: React.FC<VersionBadgeProps> = ({ className = '' }) => {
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
        onClick={() => setIsOpen(true)}
        title="عرض سجل الإصدارات والتحديثات"
        className={`inline-flex items-center gap-1 rounded-md border border-slate-200/90 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-900/70 hover:bg-slate-100 dark:hover:bg-slate-800 px-2 py-0.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400 hover:text-teal-700 dark:hover:text-teal-300 tabular-nums transition-colors cursor-pointer whitespace-nowrap shrink-0 ${className}`}
      >
        <Tag className="w-3 h-3 shrink-0 opacity-75" aria-hidden="true" />
        <span>{APP_VERSION}</span>
      </button>

      {isOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="no-print fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-slate-950/50 backdrop-blur-[2px] p-3 sm:p-4"
            onClick={() => setIsOpen(false)}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="changelog-modal-title"
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md max-h-[88vh] flex flex-col rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden mb-[env(safe-area-inset-bottom)] sm:mb-0"
            >
              <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 shrink-0">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="w-8 h-8 rounded-lg bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800/70 text-teal-700 dark:text-teal-300 flex items-center justify-center shrink-0">
                    <Tag className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3
                      id="changelog-modal-title"
                      className="text-sm font-extrabold text-slate-900 dark:text-white"
                    >
                      سجل الإصدارات
                    </h3>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                      الإصدار الحالي: {APP_VERSION}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="إغلاق سجل الإصدارات"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-5 space-y-4 overflow-y-auto">
                {CHANGELOG_ENTRIES.map((entry) => (
                  <section
                    key={entry.version}
                    className={`rounded-xl border p-3.5 space-y-2 ${
                      entry.current
                        ? 'border-teal-300 dark:border-teal-800/80 bg-teal-50/50 dark:bg-teal-950/25'
                        : 'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/40'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="text-xs font-extrabold text-slate-900 dark:text-white tabular-nums">
                          {entry.version}
                        </span>
                        {entry.current && (
                          <span className="rounded-md bg-teal-700 text-white px-1.5 py-0.5 text-[10px] font-bold">
                            الحالي
                          </span>
                        )}
                      </div>
                      <span className="text-[11px] text-slate-500 dark:text-slate-400 shrink-0">
                        {entry.dateLabel}
                      </span>
                    </div>
                    <h4 className="text-xs font-bold text-teal-800 dark:text-teal-300">
                      {entry.title}
                    </h4>
                    <ul className="space-y-1 text-[11.5px] text-slate-600 dark:text-slate-300 list-disc pr-4 leading-relaxed">
                      {entry.changes.map((line, idx) => (
                        <li key={idx}>{line}</li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
};
