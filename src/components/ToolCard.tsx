import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { ToolDefinition } from '../types/tools';
import { getCategoryById } from '../data/tools';
import { Link } from '../lib/router';
import { TiltCard } from './TiltCard';
import { ToolIconBadge, getCategoryAccent } from './ToolIcon';

interface ToolCardProps {
  tool: ToolDefinition;
  showCategory?: boolean;
  metaLabel?: string;
}

export function ToolCard({ tool, showCategory = true, metaLabel }: ToolCardProps) {
  const category = getCategoryById(tool.category);
  const accent = getCategoryAccent(tool.category);

  return (
    <TiltCard className="h-full">
      <Link
        to={`/tools/${tool.slug}`}
        className="flex h-full flex-col justify-between p-6 focus:outline-none"
      >
        <div>
          <div className="flex items-start justify-between gap-4">
            <ToolIconBadge slug={tool.slug} size="md" />
            <ArrowUpRight
              className="h-4 w-4 text-slate-500 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-300 shrink-0"
              aria-hidden="true"
            />
          </div>

          {(showCategory || metaLabel) && (
            <div className="mt-4 flex items-center gap-2 text-xs text-slate-400">
              {showCategory && <span className={accent}>{category.name}</span>}
              {showCategory && metaLabel && <span aria-hidden="true">·</span>}
              {metaLabel && <span className="text-slate-300">{metaLabel}</span>}
            </div>
          )}

          <h3 className="mt-2 font-display text-lg font-semibold text-white group-hover:text-cyan-100 transition-colors">
            {tool.name}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">
            {tool.summary}
          </p>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-slate-400/10 pt-3.5 text-xs font-medium text-slate-300 group-hover:text-cyan-300 transition-colors">
          <span>Open workspace</span>
          <span className="text-slate-600 group-hover:text-cyan-400 transition-colors">→</span>
        </div>
      </Link>
    </TiltCard>
  );
}
