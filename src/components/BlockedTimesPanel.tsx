import React, { useState } from 'react';
import { Clock, Plus, Trash2, X } from 'lucide-react';
import type { BlockedTimeSlot, DayCode } from '../types/schedule';
import { WEEK_DAYS, formatMinutes } from '../utils/scheduleEngine';

interface BlockedTimesPanelProps {
  blockedTimes: BlockedTimeSlot[];
  onAddBlockedTime: (slot: Omit<BlockedTimeSlot, 'id'>) => void;
  onToggleBlockedTime: (id: string) => void;
  onRemoveBlockedTime: (id: string) => void;
}

const PRESET_LABELS = ['استراحة غداء', 'عمل جزئي', 'تدريب', 'مراجعة'];

const SLOT_TIME_OPTIONS = Array.from({ length: 33 }, (_, idx) => {
  const min = 420 + idx * 30; // 07:00 to 23:00 in 30-min steps
  return { value: min, label: formatMinutes(min) };
});

function summarizeDays(days: DayCode[]): string {
  const ordered = WEEK_DAYS.filter((d) => days.includes(d.code));
  if (ordered.length === WEEK_DAYS.length) return 'كل الأيام';
  return ordered.map((d) => d.short).join('، ');
}

export const BlockedTimesPanel: React.FC<BlockedTimesPanelProps> = ({
  blockedTimes,
  onAddBlockedTime,
  onToggleBlockedTime,
  onRemoveBlockedTime,
}) => {
  const [isAdding, setIsAdding] = useState(false);
  const [label, setLabel] = useState('');
  const [selectedDays, setSelectedDays] = useState<DayCode[]>(['U', 'M', 'T', 'W', 'R']);
  const [startMin, setStartMin] = useState<number>(720); // 12:00 PM
  const [endMin, setEndMin] = useState<number>(780); // 1:00 PM
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const toggleDay = (code: DayCode) => {
    setSelectedDays((prev) =>
      prev.includes(code) ? prev.filter((d) => d !== code) : [...prev, code]
    );
  };

  const resetForm = () => {
    setLabel('');
    setSelectedDays(['U', 'M', 'T', 'W', 'R']);
    setStartMin(720);
    setEndMin(780);
    setErrorMsg(null);
    setIsAdding(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanLabel = label.trim() || 'وقت محجوز';
    if (selectedDays.length === 0) {
      setErrorMsg('اختر يوماً واحداً على الأقل.');
      return;
    }
    if (endMin <= startMin) {
      setErrorMsg('وقت الانتهاء يجب أن يكون بعد وقت البداية.');
      return;
    }
    onAddBlockedTime({
      label: cleanLabel,
      days: WEEK_DAYS.filter((d) => selectedDays.includes(d.code)).map(
        (d) => d.code
      ),
      startMin,
      endMin,
      enabled: true,
    });
    resetForm();
  };

  const activeCount = blockedTimes.filter((b) => b.enabled).length;

  return (
    <div className="space-y-2.5 pt-2.5 border-t border-slate-100 dark:border-slate-800">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 min-w-0">
          <Clock className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
          <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
            أوقات شخصية محجوزة
          </span>
          {activeCount > 0 && (
            <span className="rounded-md bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 px-1.5 py-0.5 text-[10px] font-bold tabular-nums">
              {activeCount}
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={() => {
            setErrorMsg(null);
            setIsAdding((v) => !v);
          }}
          className="h-7 px-2 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-[11px] font-semibold text-teal-700 dark:text-teal-300 inline-flex items-center gap-1 whitespace-nowrap transition-colors cursor-pointer shrink-0"
        >
          {isAdding ? (
            <>
              <X className="w-3 h-3" />
              <span>إغلاق</span>
            </>
          ) : (
            <>
              <Plus className="w-3 h-3" />
              <span>حجز وقت</span>
            </>
          )}
        </button>
      </div>

      {isAdding && (
        <form
          onSubmit={handleSubmit}
          className="rounded-xl border border-amber-200/90 dark:border-amber-800/70 bg-amber-50/45 dark:bg-amber-950/20 p-3 space-y-2.5"
        >
          <div className="space-y-1.5">
            <input
              type="text"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              placeholder="اسم الالتزام (مثال: استراحة غداء)"
              maxLength={40}
              className="w-full h-9 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/30"
            />
            <div className="flex flex-wrap gap-1">
              {PRESET_LABELS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setLabel(preset)}
                  className="px-2 py-0.5 rounded-md border border-amber-200 dark:border-amber-800/60 bg-white dark:bg-slate-900 hover:bg-amber-100/70 dark:hover:bg-amber-900/40 text-[10.5px] font-medium text-amber-900 dark:text-amber-200 cursor-pointer"
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-5 gap-1 p-1 rounded-lg bg-white/80 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800">
            {WEEK_DAYS.map((day) => {
              const active = selectedDays.includes(day.code);
              return (
                <button
                  key={day.code}
                  type="button"
                  onClick={() => toggleDay(day.code)}
                  className={`py-1.5 rounded-md text-[11px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-amber-500 text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {day.short}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-2 gap-2">
            <select
              aria-label="بداية الوقت المحجوز"
              value={startMin}
              onChange={(e) => {
                const nextStart = Number(e.target.value);
                setStartMin(nextStart);
                if (endMin <= nextStart) {
                  setEndMin(Math.min(1380, nextStart + 60));
                }
                setErrorMsg(null);
              }}
              className="w-full h-9 px-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-[11.5px] font-medium text-slate-900 dark:text-slate-100 tabular-nums focus:outline-none focus:ring-2 focus:ring-teal-500/30"
            >
              {SLOT_TIME_OPTIONS.slice(0, -1).map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <select
              aria-label="نهاية الوقت المحجوز"
              value={endMin}
              onChange={(e) => {
                setEndMin(Number(e.target.value));
                setErrorMsg(null);
              }}
              className="w-full h-9 px-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-[11.5px] font-medium text-slate-900 dark:text-slate-100 tabular-nums focus:outline-none focus:ring-2 focus:ring-teal-500/30"
            >
              {SLOT_TIME_OPTIONS.slice(1).map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {errorMsg && (
            <p className="text-[11px] font-semibold text-rose-600 dark:text-rose-400">
              {errorMsg}
            </p>
          )}

          <div className="flex items-center gap-1.5">
            <button
              type="submit"
              className="flex-1 h-8 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold transition-colors cursor-pointer"
            >
              حفظ الوقت
            </button>
            <button
              type="button"
              onClick={resetForm}
              className="h-8 px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-600 dark:text-slate-300 cursor-pointer"
            >
              إلغاء
            </button>
          </div>
        </form>
      )}

      {blockedTimes.length > 0 && (
        <ul className="space-y-1.5">
          {blockedTimes.map((slot) => (
            <li
              key={slot.id}
              className={`flex items-center justify-between gap-2 rounded-lg border px-2.5 py-2 text-xs transition-colors ${
                slot.enabled
                  ? 'border-amber-200/90 dark:border-amber-800/60 bg-amber-50/55 dark:bg-amber-950/25'
                  : 'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 opacity-65'
              }`}
            >
              <label className="flex items-start gap-2 min-w-0 flex-1 cursor-pointer">
                <input
                  type="checkbox"
                  checked={slot.enabled}
                  onChange={() => onToggleBlockedTime(slot.id)}
                  className="w-3.5 h-3.5 mt-0.5 accent-amber-600 rounded shrink-0 cursor-pointer"
                />
                <div className="min-w-0">
                  <div className="font-bold text-slate-800 dark:text-slate-100 truncate leading-tight">
                    {slot.label}
                  </div>
                  <div className="text-[10.5px] text-slate-500 dark:text-slate-400 tabular-nums mt-0.5 truncate">
                    {summarizeDays(slot.days)} · {formatMinutes(slot.startMin)} –{' '}
                    {formatMinutes(slot.endMin)}
                  </div>
                </div>
              </label>
              <button
                type="button"
                onClick={() => onRemoveBlockedTime(slot.id)}
                title="حذف الوقت المحجوز"
                aria-label={`حذف ${slot.label}`}
                className="p-1 rounded-md text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 cursor-pointer shrink-0"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
