import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Sparkles,
  Users,
  Clock,
  Layers,
  HelpCircle,
  Palette,
  X,
  Check,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import type { Course } from '../types/schedule';
import {
  resolveCourseTaxonomy,
  type CollegeId,
} from '../data/courseTaxonomy';
import {
  APP_VERSION,
  CHANGELOG_ENTRIES,
  type ChangelogHighlight,
} from '../version';

interface WhatsNewModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeCourses: Course[];
  onStartTour?: () => void;
}

const HIGHLIGHT_ICONS: Record<
  ChangelogHighlight['icon'],
  React.FC<{ className?: string }>
> = {
  users: Users,
  clock: Clock,
  layers: Layers,
  help: HelpCircle,
  palette: Palette,
  sparkles: Sparkles,
};

export const WhatsNewModal: React.FC<WhatsNewModalProps> = ({
  isOpen,
  onClose,
  activeCourses,
  onStartTour,
}) => {
  const [showHistory, setShowHistory] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setShowHistory(false);
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const currentEntry = useMemo(
    () =>
      CHANGELOG_ENTRIES.find((e) => e.current) ?? CHANGELOG_ENTRIES[0],
    []
  );

  const olderEntries = useMemo(
    () => CHANGELOG_ENTRIES.filter((e) => e.version !== currentEntry?.version),
    [currentEntry]
  );

  // Detect student's active college(s) so scoped highlights only display what matters to them
  const studentColleges = useMemo(() => {
    const set = new Set<CollegeId>();
    for (const c of activeCourses) {
      const tax = resolveCourseTaxonomy(c);
      if (tax.college !== 'other') {
        set.add(tax.college);
      }
    }
    return set;
  }, [activeCourses]);

  const relevantHighlights = useMemo(() => {
    const list = currentEntry?.highlights ?? [];
    if (studentColleges.size === 0) return list;
    return list.filter(
      (item) =>
        !item.scope ||
        item.scope === 'all' ||
        studentColleges.has(item.scope)
    );
  }, [currentEntry, studentColleges]);

  if (!isOpen || !currentEntry) return null;

  return createPortal(
    <div
      className="no-print fixed inset-0 z-[105] flex items-end sm:items-center justify-center bg-slate-950/60 backdrop-blur-[2px] p-2.5 sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="whats-new-title"
    >
      <div className="w-full max-w-lg max-h-[90dvh] sm:max-h-[86vh] flex flex-col rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden mb-[env(safe-area-inset-bottom)] sm:mb-0">
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 bg-teal-50/70 dark:bg-teal-950/35 flex items-start justify-between gap-3 shrink-0">
          <div className="flex items-start gap-3 min-w-0">
            <span className="w-10 h-10 rounded-xl bg-teal-700 text-white flex items-center justify-center shrink-0 shadow-xs">
              <Sparkles className="w-5 h-5" aria-hidden="true" />
            </span>
            <div className="min-w-0 space-y-0.5">
              <div className="flex items-center gap-2">
                <h2
                  id="whats-new-title"
                  className="text-base font-extrabold text-slate-900 dark:text-white"
                >
                  ما الجديد في خُطّة
                </h2>
                <span className="rounded-md bg-white/90 dark:bg-slate-900/90 border border-teal-200 dark:border-teal-800 px-1.5 py-0.5 text-[11px] font-bold text-teal-800 dark:text-teal-300 tabular-nums">
                  {APP_VERSION}
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-snug">
                {currentEntry.title} · {currentEntry.dateLabel}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق نافذة ما الجديد"
            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-white/70 dark:hover:bg-slate-800 cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-5 overflow-y-auto space-y-3.5">
          {relevantHighlights.length > 0 ? (
            <div className="space-y-2.5">
              {relevantHighlights.map((item, idx) => {
                const Icon = HIGHLIGHT_ICONS[item.icon] ?? Sparkles;
                return (
                  <div
                    key={idx}
                    className="rounded-xl border border-slate-200/90 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 p-3.5 flex items-start gap-3"
                  >
                    <span className="w-8 h-8 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-teal-700 dark:text-teal-300 flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 space-y-0.5">
                      <h3 className="text-xs sm:text-[13px] font-bold text-slate-900 dark:text-white">
                        {item.title}
                      </h3>
                      <p className="text-[11.5px] sm:text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <ul className="space-y-2 text-xs sm:text-[13px] text-slate-700 dark:text-slate-300 list-disc pr-5 leading-relaxed">
              {currentEntry.changes.map((line, idx) => (
                <li key={idx}>{line}</li>
              ))}
            </ul>
          )}

          {/* Expandable older versions summary */}
          {olderEntries.length > 0 && (
            <div className="pt-1 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setShowHistory((v) => !v)}
                className="w-full py-1.5 flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-teal-700 dark:hover:text-teal-300 cursor-pointer"
              >
                <span>عرض التحديثات السابقة ({olderEntries.length})</span>
                {showHistory ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>

              {showHistory && (
                <div className="mt-2 space-y-2">
                  {olderEntries.map((entry) => (
                    <div
                      key={entry.version}
                      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/30 p-3 space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-slate-800 dark:text-slate-100 tabular-nums">
                          {entry.version} · {entry.title}
                        </span>
                        <span className="text-[10.5px] text-slate-500 dark:text-slate-400 shrink-0">
                          {entry.dateLabel}
                        </span>
                      </div>
                      <ul className="space-y-0.5 text-[11px] text-slate-600 dark:text-slate-300 list-disc pr-4 leading-relaxed">
                        {entry.changes.map((line, i) => (
                          <li key={i}>{line}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer actions */}
        <div className="px-4 sm:px-5 py-3.5 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 flex flex-wrap items-center justify-between gap-2 shrink-0">
          {onStartTour ? (
            <button
              type="button"
              onClick={() => {
                onClose();
                onStartTour();
              }}
              className="h-9 px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <HelpCircle className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400" />
              <span>جرّب الدليل التفاعلي</span>
            </button>
          ) : (
            <span />
          )}

          <button
            type="button"
            onClick={onClose}
            className="h-9 px-4 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <Check className="w-3.5 h-3.5" />
            <span>حسناً، فهمت</span>
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};
