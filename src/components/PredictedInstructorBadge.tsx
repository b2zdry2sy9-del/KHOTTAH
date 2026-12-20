import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Sparkles } from 'lucide-react';
import type { InstructorPrediction } from '../utils/instructorPrediction';

interface PredictedInstructorBadgeProps {
  predictions: InstructorPrediction[];
  compact?: boolean;
  nonInteractive?: boolean;
}

export const PredictedInstructorBadge: React.FC<PredictedInstructorBadgeProps> = ({
  predictions,
  compact = false,
  nonInteractive = false,
}) => {
  const [expanded, setExpanded] = useState(false);

  if (!predictions || predictions.length === 0) return null;

  const top = predictions[0];

  const headerContent = (
    <>
      <div className="flex items-center gap-1.5 min-w-0">
        <Sparkles
          className={`${
            compact ? 'w-3 h-3' : 'w-3.5 h-3.5'
          } text-amber-600 dark:text-amber-400 shrink-0`}
        />
        <span className="font-semibold text-amber-800 dark:text-amber-300 shrink-0">
          توقع غير رسمي:
        </span>
        <span className="font-bold text-slate-900 dark:text-slate-100 truncate">
          {top.instructor}
        </span>
      </div>

      <div className="flex items-center gap-1 shrink-0 tabular-nums">
        <span className="font-extrabold text-amber-700 dark:text-amber-300">
          {top.percent}%
        </span>
        {!nonInteractive &&
          (expanded ? (
            <ChevronUp className="w-3.5 h-3.5 text-amber-700/80 dark:text-amber-400/80" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5 text-amber-700/80 dark:text-amber-400/80" />
          ))}
      </div>
    </>
  );

  return (
    <div
      className={`rounded-lg border border-dashed border-amber-300/90 dark:border-amber-700/70 bg-amber-50/70 dark:bg-amber-950/25 ${
        compact ? 'px-2.5 py-1.5 text-[11px]' : 'px-2.5 py-2 text-xs'
      }`}
    >
      {nonInteractive ? (
        <div className="w-full flex items-center justify-between gap-2 text-right">
          {headerContent}
        </div>
      ) : (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setExpanded((v) => !v);
          }}
          className="w-full flex items-center justify-between gap-2 text-right cursor-pointer"
          aria-expanded={expanded}
        >
          {headerContent}
        </button>
      )}

      {!nonInteractive && expanded && (
        <div
          className="mt-2 pt-2 border-t border-amber-200/80 dark:border-amber-800/60 space-y-2"
          onClick={(e) => e.stopPropagation()}
        >
          {predictions.map((item) => (
            <div key={item.instructor} className="space-y-1">
              <div className="flex items-center justify-between gap-2 text-[11.5px]">
                <span className="font-semibold text-slate-800 dark:text-slate-100 truncate">
                  {item.instructor}
                </span>
                <span className="font-bold text-amber-700 dark:text-amber-300 tabular-nums shrink-0">
                  {item.percent}%
                </span>
              </div>
              <div className="h-1.5 rounded-full bg-amber-200/60 dark:bg-amber-900/50 overflow-hidden">
                <div
                  className="h-full rounded-full bg-amber-500 dark:bg-amber-400 transition-all"
                  style={{ width: `${Math.min(100, item.percent)}%` }}
                />
              </div>
              {item.reasons.length > 0 && (
                <div className="text-[10.5px] text-slate-600 dark:text-slate-400 leading-snug">
                  {item.reasons.join(' · ')}
                </div>
              )}
            </div>
          ))}
          <p className="pt-1 text-[10px] text-amber-800/80 dark:text-amber-300/80 leading-relaxed">
            تقدير إحصائي غير رسمي مبني على الفصلين السابقين، والفترة الزمنية، وعدم تعارض الأوقات.
          </p>
        </div>
      )}
    </div>
  );
};
