import React from 'react';
import type { ToolCategoryId } from '../types/tools';

export function CategoryIllustration({ category }: { category: ToolCategoryId }) {
  switch (category) {
    case 'text-counting':
      return (
        <svg viewBox="0 0 180 68" fill="none" className="h-14 w-full" aria-hidden="true">
          <rect x="6" y="42" width="18" height="20" rx="4" fill="#7C3AED" fillOpacity="0.45" />
          <rect x="30" y="28" width="18" height="34" rx="4" fill="#6366F1" fillOpacity="0.55" />
          <rect x="54" y="16" width="18" height="46" rx="4" fill="#3B82F6" fillOpacity="0.65" />
          <rect x="78" y="22" width="18" height="40" rx="4" fill="#0EA5E9" fillOpacity="0.65" />
          <rect x="102" y="10" width="18" height="52" rx="4" fill="#22D3EE" fillOpacity="0.72" />
          <path d="M12 34 L39 21 L63 11 L87 17 L111 6" stroke="#A78BFA" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="3 3" />
          <rect x="132" y="16" width="42" height="8" rx="3" fill="rgba(226,232,240,0.22)" />
          <rect x="132" y="30" width="28" height="6" rx="3" fill="rgba(148,163,184,0.22)" />
          <rect x="132" y="42" width="36" height="6" rx="3" fill="rgba(34,211,238,0.35)" />
        </svg>
      );
    case 'text-cleaning':
      return (
        <svg viewBox="0 0 180 68" fill="none" className="h-14 w-full" aria-hidden="true">
          <rect x="6" y="10" width="32" height="6" rx="3" fill="rgba(148,163,184,0.22)" />
          <rect x="52" y="10" width="20" height="6" rx="3" fill="rgba(244,63,94,0.35)" />
          <rect x="6" y="26" width="54" height="6" rx="3" fill="rgba(148,163,184,0.2)" />
          <rect x="6" y="42" width="42" height="6" rx="3" fill="rgba(244,63,94,0.28)" />
          <path d="M84 34 H104 M98 28 L104 34 L98 40" stroke="#22D3EE" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="116" y="14" width="56" height="7" rx="3.5" fill="url(#cleanGrad)" />
          <rect x="116" y="30" width="44" height="7" rx="3.5" fill="url(#cleanGrad)" opacity="0.8" />
          <rect x="116" y="46" width="50" height="7" rx="3.5" fill="url(#cleanGrad)" opacity="0.65" />
          <defs>
            <linearGradient id="cleanGrad" x1="116" y1="0" x2="172" y2="0" gradientUnits="userSpaceOnUse">
              <stop stopColor="#A78BFA" />
              <stop offset="1" stopColor="#22D3EE" />
            </linearGradient>
          </defs>
        </svg>
      );
    case 'text-formatting':
      return (
        <svg viewBox="0 0 180 68" fill="none" className="h-14 w-full" aria-hidden="true">
          <rect x="8" y="8" width="66" height="52" rx="10" fill="rgba(15,23,42,0.75)" stroke="rgba(167,139,250,0.3)" />
          <text x="23" y="44" fill="#C4B5FD" fontFamily="Space Grotesk, sans-serif" fontSize="28" fontWeight="700">Aa</text>
          <path d="M82 34 H98 M92 28 L98 34 L92 40" stroke="#60A5FA" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="106" y="12" width="66" height="10" rx="4" fill="rgba(96,165,250,0.35)" />
          <rect x="106" y="29" width="52" height="10" rx="4" fill="rgba(167,139,250,0.3)" />
          <rect x="106" y="46" width="60" height="10" rx="4" fill="rgba(34,211,238,0.3)" />
        </svg>
      );
    case 'text-conversion':
      return (
        <svg viewBox="0 0 180 68" fill="none" className="h-14 w-full" aria-hidden="true">
          <rect x="8" y="14" width="58" height="40" rx="8" fill="rgba(15,23,42,0.78)" stroke="rgba(34,211,238,0.32)" />
          <text x="22" y="40" fill="#67E8F9" fontFamily="JetBrains Mono, monospace" fontSize="16" fontWeight="600">&lt;/&gt;</text>
          <path d="M74 28 H106 M100 22 L106 28 L100 34" stroke="#22D3EE" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M106 42 H74 M80 36 L74 42 L80 48" stroke="#A78BFA" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="114" y="14" width="58" height="40" rx="8" fill="rgba(15,23,42,0.78)" stroke="rgba(167,139,250,0.32)" />
          <text x="128" y="40" fill="#C4B5FD" fontFamily="JetBrains Mono, monospace" fontSize="14" fontWeight="600">%20</text>
        </svg>
      );
    case 'text-analysis':
      return (
        <svg viewBox="0 0 180 68" fill="none" className="h-14 w-full" aria-hidden="true">
          <circle cx="42" cy="34" r="22" stroke="rgba(167,139,250,0.35)" strokeWidth="1.5" />
          <circle cx="42" cy="34" r="14" stroke="rgba(34,211,238,0.55)" strokeWidth="1.5" strokeDasharray="4 3" />
          <text x="30" y="39" fill="#E0E7FF" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="600">U+</text>
          <rect x="78" y="12" width="94" height="12" rx="4" fill="rgba(15,23,42,0.8)" stroke="rgba(148,163,184,0.18)" />
          <text x="86" y="21" fill="#67E8F9" fontFamily="JetBrains Mono, monospace" fontSize="8">U+00A0 · NBSP</text>
          <rect x="78" y="29" width="94" height="12" rx="4" fill="rgba(15,23,42,0.8)" stroke="rgba(148,163,184,0.18)" />
          <text x="86" y="38" fill="#C4B5FD" fontFamily="JetBrains Mono, monospace" fontSize="8">U+200B · ZWSP</text>
          <rect x="78" y="46" width="94" height="12" rx="4" fill="rgba(15,23,42,0.8)" stroke="rgba(148,163,184,0.18)" />
          <text x="86" y="55" fill="#93C5FD" fontFamily="JetBrains Mono, monospace" fontSize="8">UTF-8 · 3 bytes</text>
        </svg>
      );
    case 'text-comparison':
      return (
        <svg viewBox="0 0 180 68" fill="none" className="h-14 w-full" aria-hidden="true">
          <rect x="8" y="10" width="76" height="48" rx="8" fill="rgba(15,23,42,0.78)" stroke="rgba(148,163,184,0.2)" />
          <rect x="16" y="20" width="48" height="6" rx="3" fill="rgba(148,163,184,0.28)" />
          <rect x="16" y="32" width="58" height="6" rx="3" fill="rgba(244,63,94,0.55)" />
          <rect x="16" y="44" width="38" height="6" rx="3" fill="rgba(148,163,184,0.25)" />
          <rect x="96" y="10" width="76" height="48" rx="8" fill="rgba(15,23,42,0.78)" stroke="rgba(34,211,238,0.28)" />
          <rect x="104" y="20" width="48" height="6" rx="3" fill="rgba(148,163,184,0.28)" />
          <rect x="104" y="32" width="60" height="6" rx="3" fill="rgba(16,185,129,0.62)" />
          <rect x="104" y="44" width="50" height="6" rx="3" fill="rgba(34,211,238,0.5)" />
        </svg>
      );
  }
}
