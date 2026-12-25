import React from 'react';

interface KhuttaLogoProps {
  className?: string;
}

export const KhuttaLogo: React.FC<KhuttaLogoProps> = ({
  className = 'w-8 h-8',
}) => {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="khutta-logo-grad"
          x1="6"
          y1="4"
          x2="58"
          y2="60"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="var(--khutta-logo-start, #0D9488)" />
          <stop offset="100%" stopColor="var(--khutta-logo-end, #0F766E)" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="16" fill="url(#khutta-logo-grad)" />
      <rect
        x="13"
        y="14"
        width="38"
        height="36"
        rx="7"
        stroke="#FFFFFF"
        strokeOpacity="0.94"
        strokeWidth="3.2"
      />
      <path
        d="M13 24H51"
        stroke="#FFFFFF"
        strokeOpacity="0.94"
        strokeWidth="3.2"
      />
      <path
        d="M23 10V17M41 10V17"
        stroke="#FFFFFF"
        strokeOpacity="0.95"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <rect
        x="19"
        y="30"
        width="10"
        height="6"
        rx="2"
        fill="#FFFFFF"
        fillOpacity="0.92"
      />
      <rect x="34" y="30" width="11" height="6" rx="2" fill="#FBBF24" />
      <rect x="19" y="39" width="17" height="5.5" rx="2" fill="#FBBF24" />
      <rect
        x="39"
        y="39"
        width="6"
        height="5.5"
        rx="2"
        fill="#FFFFFF"
        fillOpacity="0.7"
      />
    </svg>
  );
};
