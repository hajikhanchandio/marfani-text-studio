import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { TOOL_CATEGORIES, searchTools } from '../data/tools';
import type { ToolCategoryId } from '../types/tools';
import { useRouter } from '../lib/router';
import { SeoHead } from '../components/SeoHead';
import { ToolCard } from '../components/ToolCard';

const DIRECTORY_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Tools Directory – Marfani Text Studio',
  description:
    'Search and browse all 15 browser-based text utilities across counting, cleaning, formatting, conversion, analysis, and comparison.',
};

function parseCategory(value: string | null): ToolCategoryId | 'all' {
  if (!value) return 'all';
  const match = TOOL_CATEGORIES.find((c) => c.id === value);
  return match ? match.id : 'all';
}

export function ToolsDirectoryPage() {
  const { search, navigate } = useRouter();
  const params = useMemo(() => new URLSearchParams(search), [search]);

  const [query, setQuery] = useState(() => params.get('q') ?? '');
  const [selectedCategory, setSelectedCategory] = useState<ToolCategoryId | 'all'>(() =>
    parseCategory(params.get('category'))
  );

  useEffect(() => {
    const nextParams = new URLSearchParams(search);
    setSelectedCategory(parseCategory(nextParams.get('category')));
    const urlQ = nextParams.get('q');
    if (urlQ !== null) setQuery(urlQ);
  }, [search]);

  const handleCategoryChange = (cat: ToolCategoryId | 'all') => {
    setSelectedCategory(cat);
    const next = new URLSearchParams();
    if (cat !== 'all') next.set('category', cat);
    if (query.trim()) next.set('q', query.trim());
    const qs = next.toString();
    navigate(qs ? `/tools?${qs}` : '/tools', { replace: true });
  };

  const results = useMemo(() => searchTools(query, selectedCategory), [query, selectedCategory]);

  const activeCategoryName =
    selectedCategory === 'all'
      ? 'All categories'
      : TOOL_CATEGORIES.find((c) => c.id === selectedCategory)?.name ?? 'All categories';

  return (
    <>
      <SeoHead
        title="All Text Tools Directory – Marfani Text Studio"
        description="Browse and search all 15 browser-based text tools for counting, cleaning, formatting, conversion, Unicode analysis, and comparison."
        canonicalPath="/tools"
        jsonLd={DIRECTORY_JSON_LD}
      />

      <section className="border-b border-slate-400/10 bg-[#070B16]/60">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-xs font-medium text-cyan-300">Tools directory</p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Every text tool in <span className="text-gradient-animated">one studio</span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
            Filter by workflow category or search by tool name and task. Every card launches its own dedicated workspace.
          </p>

          {/* Search bar */}
          <div className="mt-8 max-w-xl">
            <div className="group flex items-center rounded-2xl border border-slate-400/20 bg-[#0A0F1E]/85 backdrop-blur-xl focus-within:border-cyan-400/60 focus-within:shadow-[0_0_28px_-8px_rgba(34,211,238,0.4)] transition-all">
              <Search className="ml-4 h-4 w-4 shrink-0 text-slate-400 group-focus-within:text-cyan-300" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter tools by name, category, or keyword..."
                aria-label="Filter tools"
                className="h-12 w-full bg-transparent px-3 text-sm text-white placeholder:text-slate-400 focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear filter"
                  className="mr-2 rounded-md p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          {/* Interactive Category Filter Buttons */}
          <div className="mt-6 flex flex-wrap items-center gap-2" role="tablist" aria-label="Tool categories">
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => handleCategoryChange('all')}
              className={`rounded-xl px-4 py-2 text-xs font-medium transition-all whitespace-nowrap shrink-0 ${
                selectedCategory === 'all'
                  ? 'bg-gradient-to-r from-violet-600 to-cyan-600 text-white shadow-[0_0_20px_-6px_rgba(124,58,237,0.75)]'
                  : 'border border-slate-400/20 bg-white/[0.03] text-slate-300 hover:border-slate-300/40 hover:text-white'
              }`}
            >
              All tools
            </button>
            {TOOL_CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category.id}
                onClick={() => handleCategoryChange(category.id)}
                className={`rounded-xl px-4 py-2 text-xs font-medium transition-all whitespace-nowrap shrink-0 ${
                  selectedCategory === category.id
                    ? 'bg-gradient-to-r from-violet-600 to-cyan-600 text-white shadow-[0_0_20px_-6px_rgba(124,58,237,0.75)]'
                    : 'border border-slate-400/20 bg-white/[0.03] text-slate-300 hover:border-slate-300/40 hover:text-white'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 border-b border-slate-400/15 pb-4 text-xs text-slate-400">
            <span>
              {activeCategoryName} ·{' '}
              <span className="tabular-nums font-medium text-white">
                {results.length} {results.length === 1 ? 'tool' : 'tools'}
              </span>
            </span>
            {(query.trim() || selectedCategory !== 'all') && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  handleCategoryChange('all');
                }}
                className="font-medium text-cyan-300 hover:underline whitespace-nowrap shrink-0"
              >
                Reset filters
              </button>
            )}
          </div>

          {results.length === 0 ? (
            <div className="my-12 rounded-2xl glass-panel p-12 text-center">
              <p className="font-display text-lg font-semibold text-white">No matching tools found</p>
              <p className="mt-2 text-sm text-slate-400">
                Try a broader keyword or switch back to all categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  handleCategoryChange('all');
                }}
                className="cta-shimmer mt-6 rounded-xl px-5 py-2.5 text-sm font-medium text-white"
              >
                Show all tools
              </button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((tool, index) => (
                <motion.div
                  key={tool.slug}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: Math.min(index * 0.03, 0.25), ease: [0.16, 1, 0.3, 1] }}
                >
                  <ToolCard tool={tool} />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
