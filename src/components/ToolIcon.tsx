import React from 'react';
import {
  AlignLeft,
  ALargeSmall,
  Binary,
  CaseLower,
  CaseSensitive,
  CaseUpper,
  Code2,
  Eraser,
  GitCompareArrows,
  Hash,
  Link2,
  ListFilter,
  Rows3,
  ScanText,
  Sparkles,
  Type,
  type LucideIcon,
} from 'lucide-react';
import type { ToolCategoryId, ToolSlug } from '../types/tools';

interface IconStyle {
  Icon: LucideIcon;
  gradient: string;
  glow: string;
  accentText: string;
}

const TOOL_ICON_MAP: Record<ToolSlug, IconStyle> = {
  'word-counter': {
    Icon: ScanText,
    gradient: 'from-violet-500/25 via-indigo-500/20 to-cyan-500/20',
    glow: 'border-violet-400/30',
    accentText: 'text-violet-300',
  },
  'character-counter': {
    Icon: Hash,
    gradient: 'from-cyan-500/25 via-sky-500/20 to-blue-500/20',
    glow: 'border-cyan-400/30',
    accentText: 'text-cyan-300',
  },
  'line-counter': {
    Icon: AlignLeft,
    gradient: 'from-blue-500/25 via-indigo-500/20 to-violet-500/20',
    glow: 'border-blue-400/30',
    accentText: 'text-blue-300',
  },
  'remove-extra-spaces': {
    Icon: Eraser,
    gradient: 'from-fuchsia-500/25 via-violet-500/20 to-purple-500/20',
    glow: 'border-fuchsia-400/30',
    accentText: 'text-fuchsia-300',
  },
  'remove-duplicate-lines': {
    Icon: ListFilter,
    gradient: 'from-violet-500/25 via-purple-500/20 to-blue-500/20',
    glow: 'border-violet-400/30',
    accentText: 'text-violet-300',
  },
  'remove-blank-lines': {
    Icon: Rows3,
    gradient: 'from-indigo-500/25 via-blue-500/20 to-cyan-500/20',
    glow: 'border-indigo-400/30',
    accentText: 'text-indigo-300',
  },
  'uppercase-converter': {
    Icon: CaseUpper,
    gradient: 'from-cyan-500/25 via-teal-500/20 to-blue-500/20',
    glow: 'border-cyan-400/30',
    accentText: 'text-cyan-300',
  },
  'lowercase-converter': {
    Icon: CaseLower,
    gradient: 'from-blue-500/25 via-sky-500/20 to-indigo-500/20',
    glow: 'border-blue-400/30',
    accentText: 'text-blue-300',
  },
  'title-case-converter': {
    Icon: ALargeSmall,
    gradient: 'from-violet-500/25 via-fuchsia-500/20 to-indigo-500/20',
    glow: 'border-violet-400/30',
    accentText: 'text-violet-300',
  },
  'sentence-case-converter': {
    Icon: CaseSensitive,
    gradient: 'from-purple-500/25 via-indigo-500/20 to-blue-500/20',
    glow: 'border-purple-400/30',
    accentText: 'text-purple-300',
  },
  'url-encoder-decoder': {
    Icon: Link2,
    gradient: 'from-cyan-500/25 via-blue-500/20 to-violet-500/20',
    glow: 'border-cyan-400/30',
    accentText: 'text-cyan-300',
  },
  'html-entity-encoder-decoder': {
    Icon: Code2,
    gradient: 'from-sky-500/25 via-indigo-500/20 to-purple-500/20',
    glow: 'border-sky-400/30',
    accentText: 'text-sky-300',
  },
  'unicode-inspector': {
    Icon: Binary,
    gradient: 'from-violet-500/25 via-cyan-500/20 to-blue-500/20',
    glow: 'border-cyan-400/30',
    accentText: 'text-cyan-300',
  },
  'text-difference-checker': {
    Icon: GitCompareArrows,
    gradient: 'from-fuchsia-500/25 via-blue-500/20 to-cyan-500/20',
    glow: 'border-violet-400/30',
    accentText: 'text-violet-300',
  },
  'paragraph-comparison': {
    Icon: Type,
    gradient: 'from-indigo-500/25 via-violet-500/20 to-cyan-500/20',
    glow: 'border-indigo-400/30',
    accentText: 'text-indigo-300',
  },
};

export function ToolIconBadge({
  slug,
  size = 'md',
}: {
  slug: ToolSlug;
  size?: 'sm' | 'md' | 'lg';
}) {
  const entry = TOOL_ICON_MAP[slug] ?? {
    Icon: Sparkles,
    gradient: 'from-violet-500/25 to-cyan-500/20',
    glow: 'border-violet-400/30',
    accentText: 'text-violet-300',
  };
  const { Icon } = entry;

  const boxClass =
    size === 'sm' ? 'h-8 w-8 rounded-lg' : size === 'lg' ? 'h-12 w-12 rounded-xl' : 'h-10 w-10 rounded-xl';
  const iconClass = size === 'sm' ? 'h-4 w-4' : size === 'lg' ? 'h-6 w-6' : 'h-5 w-5';

  return (
    <div
      className={`inline-flex items-center justify-center border bg-gradient-to-br ${boxClass} ${entry.gradient} ${entry.glow} shrink-0`}
      aria-hidden="true"
    >
      <Icon className={`${iconClass} ${entry.accentText}`} />
    </div>
  );
}

export function getCategoryAccent(category: ToolCategoryId): string {
  switch (category) {
    case 'text-counting':
      return 'text-cyan-300';
    case 'text-cleaning':
      return 'text-violet-300';
    case 'text-formatting':
      return 'text-blue-300';
    case 'text-conversion':
      return 'text-sky-300';
    case 'text-analysis':
      return 'text-fuchsia-300';
    case 'text-comparison':
      return 'text-indigo-300';
  }
}
