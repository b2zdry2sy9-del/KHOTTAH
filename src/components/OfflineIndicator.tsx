import React from 'react';
import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="no-print fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-3 left-3 sm:left-auto sm:right-4 z-50 flex items-center justify-center sm:justify-start gap-2 rounded-xl border border-amber-300/80 dark:border-amber-700/70 bg-amber-50/95 dark:bg-amber-950/95 px-3.5 py-2 text-xs font-semibold text-amber-900 dark:text-amber-200 shadow-lg backdrop-blur-xs"
    >
      <WifiOff className="w-3.5 h-3.5 shrink-0 text-amber-700 dark:text-amber-300" />
      <span>أنت غير متصل بالإنترنت — تُعرض البيانات المحفوظة</span>
    </div>
  );
};
