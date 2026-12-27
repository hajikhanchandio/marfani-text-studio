import React from 'react';

interface BrandLogoMarkProps {
  size?: number;
  className?: string;
}

export function BrandLogoMark({ size = 32, className = '' }: BrandLogoMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="brand-bg" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#181036" />
          <stop offset="52%" stopColor="#0C1226" />
          <stop offset="100%" stopColor="#060812" />
        </linearGradient>
        <linearGradient id="brand-stroke" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.95" />
        </linearGradient>
        <linearGradient id="brand-glyph" x1="14" y1="14" x2="50" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#C4B5FD" />
          <stop offset="48%" stopColor="#60A5FA" />
          <stop offset="100%" stopColor="#22D3EE" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="16" fill="url(#brand-bg)" />
      <rect x="2" y="2" width="60" height="60" rx="16" stroke="url(#brand-stroke)" strokeWidth="2" />
      <path
        d="M16 45.5V18h6.2L32 32.8 41.8 18H48v27.5h-6V28.4L32 43l-10-14.6v17.1H16Z"
        fill="url(#brand-glyph)"
      />
      <rect x="16" y="49" width="32" height="2.6" rx="1.3" fill="url(#brand-glyph)" opacity="0.7" />
    </svg>
  );
}
