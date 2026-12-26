import React from 'react';

export const X_ACCOUNT_HANDLE = '@khottah_';
export const X_ACCOUNT_URL = 'https://x.com/khottah_';

interface XAccountLinkProps {
  className?: string;
}

export const XAccountLink: React.FC<XAccountLinkProps> = ({ className = '' }) => {
  return (
    <a
      href={X_ACCOUNT_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="حساب خُطّة على منصة إكس"
      title="تابع خُطّة على منصة إكس"
      className={`inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-3.5 h-3.5 shrink-0"
        aria-hidden="true"
      >
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
      <span dir="ltr" className="font-medium">
        {X_ACCOUNT_HANDLE}
      </span>
    </a>
  );
};
