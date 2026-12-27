import React from 'react';
import type { TextMetrics } from '../types/tools';
import { formatReadingTime } from '../lib/textEngine';

interface StatsStripProps {
  metrics: TextMetrics;
  compact?: boolean;
}

export function StatsStrip({ metrics, compact = false }: StatsStripProps) {
  const items = [
    { label: 'Words', value: metrics.words.toLocaleString(), glow: 'text-white' },
    { label: 'Characters', value: metrics.characters.toLocaleString(), glow: 'text-cyan-200' },
    { label: 'No spaces', value: metrics.charactersNoSpaces.toLocaleString(), glow: 'text-violet-200' },
    { label: 'Lines', value: metrics.lines.toLocaleString(), glow: 'text-blue-200' },
    { label: 'Paragraphs', value: metrics.paragraphs.toLocaleString(), glow: 'text-slate-100' },
    { label: 'Reading time', value: formatReadingTime(metrics.readingTimeMinutes), glow: 'text-cyan-300' },
  ];

  return (
    <div
      className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-y sm:divide-y-0 sm:divide-x divide-slate-400/10 rounded-2xl glass-panel overflow-hidden"
      aria-label="Live text statistics"
    >
      {items.map((item) => (
        <div key={item.label} className={compact ? 'px-4 py-3' : 'px-4 py-4'}>
          <div className="text-xs text-slate-400">{item.label}</div>
          <div
            className={`mt-1 font-display font-semibold tabular-nums ${item.glow} ${
              compact ? 'text-base' : 'text-xl'
            }`}
          >
            {item.value}
          </div>
        </div>
      ))}
    </div>
  );
}
