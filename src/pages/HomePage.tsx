import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Copy,
  Download,
  Layers,
  Lock,
  Search,
  Sparkles,
  X,
  Zap,
} from 'lucide-react';
import {
  TOOL_CATEGORIES,
  TOOLS,
  getCategoryById,
  getToolBySlug,
  getToolsByCategory,
  searchTools,
} from '../data/tools';
import type { ToolDefinition, ToolSlug } from '../types/tools';
import { Link, useRouter } from '../lib/router';
import { clearRecentTools, getRecentToolSlugs } from '../lib/storage';
import { computeTextMetrics, removeExtraSpaces, toTitleCase } from '../lib/textEngine';
import { useClipboard } from '../hooks/useClipboard';
import { SeoHead } from '../components/SeoHead';
import { ToolCard } from '../components/ToolCard';
import { HeroFloatingElements } from '../components/HeroScene3D';
import { CategoryIllustration } from '../components/CategoryIllustration';
import { ToolIconBadge } from '../components/ToolIcon';
import { TiltCard } from '../components/TiltCard';

const HOMEPAGE_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Marfani Text Studio',
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'All',
  description:
    'Transform Your Text. Elevate Your Workflow. Count, clean, format, convert, inspect, and compare text directly in your browser.',
  publisher: {
    '@type': 'Organization',
    name: 'Marfani Technologies',
  },
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
  },
};

const QUICK_SAMPLE = '  Marfani Text Studio   brings  15 focused   text utilities into one futuristic workspace.  ';

const FEATURES = [
  {
    Icon: Lock,
    title: 'Browser-Native Privacy',
    description:
      'Every count, cleanup, encoding conversion, Unicode scan, and diff executes locally inside your browser tab with no external text uploads.',
    gradient: 'from-violet-500/25 to-indigo-500/20',
    accent: 'text-violet-300',
  },
  {
    Icon: Zap,
    title: 'Instant Live Processing',
    description:
      'Watch statistics, transformed outputs, and side-by-side differences update on every keystroke without reloading or waiting on queues.',
    gradient: 'from-cyan-500/25 to-blue-500/20',
    accent: 'text-cyan-300',
  },
  {
    Icon: Layers,
    title: 'One Cohesive Workspace',
    description:
      'Switch seamlessly across counting, cleaning, formatting, conversion, analysis, and comparison tools sharing consistent controls.',
    gradient: 'from-blue-500/25 to-violet-500/20',
    accent: 'text-blue-300',
  },
  {
    Icon: Download,
    title: 'Ready to Copy & Export',
    description:
      'Copy formatted outputs, summary reports, or unified diffs in one click, or download clean text and CSV files directly.',
    gradient: 'from-fuchsia-500/25 to-cyan-500/20',
    accent: 'text-fuchsia-300',
  },
];

export function HomePage() {
  const { navigate } = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [recentSlugs, setRecentSlugs] = useState<ToolSlug[]>(() => getRecentToolSlugs());
  const [scratchText, setScratchText] = useState(QUICK_SAMPLE);
  const { copiedKey, copy } = useClipboard();
  const searchBoxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleUpdate = (event: Event) => {
      const custom = event as CustomEvent<ToolSlug[]>;
      setRecentSlugs(Array.isArray(custom.detail) ? custom.detail : getRecentToolSlugs());
    };
    window.addEventListener('marfani-recent-updated', handleUpdate);
    return () => window.removeEventListener('marfani-recent-updated', handleUpdate);
  }, []);

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(event.target as Node)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const searchResults = useMemo(() => searchTools(searchQuery), [searchQuery]);
  const popularTools = useMemo(() => TOOLS.filter((tool) => tool.popular), []);
  const recentTools = useMemo(
    () =>
      recentSlugs
        .map((slug) => getToolBySlug(slug))
        .filter((tool): tool is ToolDefinition => Boolean(tool)),
    [recentSlugs]
  );

  const scratchMetrics = useMemo(() => computeTextMetrics(scratchText), [scratchText]);

  const handleSearchSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = searchQuery.trim();
    if (!trimmed) {
      navigate('/tools');
      return;
    }
    if (searchResults.length === 1) {
      navigate(`/tools/${searchResults[0].slug}`);
      return;
    }
    navigate(`/tools?q=${encodeURIComponent(trimmed)}`);
  };

  const applyQuickAction = (action: 'clean' | 'title' | 'upper' | 'lower') => {
    if (action === 'clean') {
      setScratchText((prev) =>
        removeExtraSpaces(prev, {
          trimLines: true,
          collapseSpaces: true,
          collapseBlankLines: true,
          convertTabs: true,
        })
      );
    } else if (action === 'title') {
      setScratchText((prev) => toTitleCase(prev, { smartMinorWords: true, preserveAcronyms: true }));
    } else if (action === 'upper') {
      setScratchText((prev) => prev.toUpperCase());
    } else {
      setScratchText((prev) => prev.toLowerCase());
    }
  };

  return (
    <>
      <SeoHead
        title="Marfani Text Studio – Powerful Text Tools. One Workspace."
        description="Count, clean, format, convert, inspect, and compare text in one fast browser workspace with Marfani Text Studio. A Marfani Technologies Product."
        canonicalPath="/"
        jsonLd={HOMEPAGE_JSON_LD}
      />

      {/* Spectacular Futuristic Hero Section */}
      <section className="relative overflow-x-clip border-b border-slate-400/10">
        {/* Soft horizon glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[min(1100px,100%)] -translate-x-1/2 rounded-full bg-gradient-to-b from-violet-600/20 via-blue-600/10 to-transparent blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-14 sm:px-6 sm:pb-24 sm:pt-20 lg:px-8 lg:pt-24">
          {/* Centered Expressive Hero Copy */}
          <div className="mx-auto max-w-4xl text-center">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="text-sm font-medium tracking-wide text-cyan-300"
            >
              A Marfani Technologies Product
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-6xl lg:text-[4.25rem] lg:leading-[1.06]"
            >
              <span className="text-white">Transform Your Text.</span>
              <br />
              <span className="text-gradient-animated">Elevate Your Workflow.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg"
            >
              Powerful Text Tools. One Workspace. Count, clean, format, convert, inspect Unicode, and compare
              revisions inside a precision browser-native studio.
            </motion.p>

            {/* Primary CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap items-center justify-center gap-4"
            >
              <Link
                to="/tools"
                className="cta-shimmer inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0"
              >
                <span>Explore all 15 tools</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/tools/word-counter"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-400/25 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-slate-100 backdrop-blur-md hover:border-cyan-400/50 hover:bg-white/[0.08] transition-colors whitespace-nowrap shrink-0"
              >
                <Sparkles className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                <span>Launch Word Counter</span>
              </Link>
            </motion.div>

            {/* Hero Live Tool Search */}
            <motion.div
              ref={searchBoxRef}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="relative mx-auto mt-8 max-w-2xl text-left"
            >
              <form onSubmit={handleSearchSubmit} role="search" aria-label="Search text tools">
                <div className="group flex items-center rounded-2xl border border-slate-400/20 bg-[#0A0F1E]/85 backdrop-blur-xl focus-within:border-cyan-400/60 focus-within:shadow-[0_0_32px_-8px_rgba(34,211,238,0.45)] transition-all">
                  <Search className="ml-4 h-5 w-5 shrink-0 text-slate-400 group-focus-within:text-cyan-300 transition-colors" aria-hidden="true" />
                  <input
                    type="search"
                    value={searchQuery}
                    onFocus={() => setSearchFocused(true)}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search tools (word counter, duplicate lines, Unicode, diff)..."
                    aria-label="Search text tools"
                    className="h-12 w-full bg-transparent px-3 text-sm text-white placeholder:text-slate-400 focus:outline-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                      className="mr-1 rounded-md p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                  <button
                    type="submit"
                    className="mr-1.5 shrink-0 rounded-xl bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-600/80 transition-colors whitespace-nowrap"
                  >
                    Find tool
                  </button>
                </div>
              </form>

              <AnimatePresence>
                {searchFocused && searchQuery.trim().length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.16 }}
                    className="absolute left-0 right-0 top-full z-30 mt-2 max-h-80 overflow-y-auto studio-scroll rounded-2xl border border-slate-400/20 bg-[#080C1A]/95 backdrop-blur-2xl shadow-[0_28px_80px_-16px_rgba(0,0,0,0.95)]"
                  >
                    {searchResults.length === 0 ? (
                      <div className="px-4 py-5 text-sm text-slate-400">
                        No tools matched "{searchQuery}".{' '}
                        <Link
                          to="/tools"
                          onClick={() => setSearchFocused(false)}
                          className="font-medium text-cyan-300 hover:underline"
                        >
                          Browse all tools
                        </Link>
                      </div>
                    ) : (
                      <ul className="divide-y divide-slate-400/10">
                        {searchResults.map((tool) => (
                          <li key={tool.slug}>
                            <Link
                              to={`/tools/${tool.slug}`}
                              onClick={() => setSearchFocused(false)}
                              className="flex items-center gap-3 px-4 py-3 hover:bg-white/5 transition-colors"
                            >
                              <ToolIconBadge slug={tool.slug} size="sm" />
                              <div className="min-w-0 flex-1">
                                <div className="font-display text-sm font-semibold text-white truncate">
                                  {tool.name}
                                </div>
                                <div className="text-xs text-slate-400 truncate">
                                  {getCategoryById(tool.category).name} · {tool.summary}
                                </div>
                              </div>
                              <ArrowRight className="h-4 w-4 shrink-0 text-cyan-300" aria-hidden="true" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Interactive 3D Floating Studio Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto mt-14 max-w-4xl"
          >
            <HeroFloatingElements />

            <div className="glow-border-animated rounded-2xl p-[1px] shadow-[0_32px_90px_-24px_rgba(124,58,237,0.5)]">
              <div className="rounded-[15px] bg-[#070B16]/95 backdrop-blur-2xl overflow-hidden">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-400/15 bg-white/[0.02] px-5 py-3">
                  <div className="flex items-center gap-2 text-xs text-slate-300">
                    <span className="font-display font-semibold text-white">Interactive Scratchpad</span>
                    <span aria-hidden="true" className="text-slate-600">·</span>
                    <span className="text-cyan-300">Live browser processing</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => copy(scratchText, 'hero')}
                    disabled={!scratchText}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-400/20 bg-white/5 px-3 py-1 text-xs font-medium text-slate-200 hover:border-cyan-400/40 hover:text-white disabled:opacity-40 transition-colors"
                  >
                    {copiedKey === 'hero' ? <Check className="h-3.5 w-3.5 text-emerald-300" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copiedKey === 'hero' ? 'Copied' : 'Copy text'}</span>
                  </button>
                </div>

                <textarea
                  id="hero-scratchpad"
                  value={scratchText}
                  onChange={(e) => setScratchText(e.target.value)}
                  placeholder="Try typing or pasting text right here to transform it instantly..."
                  aria-label="Interactive text scratchpad"
                  className="min-h-[128px] w-full resize-none bg-transparent px-5 py-4 font-mono-editor text-sm leading-relaxed text-slate-100 placeholder:text-slate-500 focus:outline-none"
                />

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-400/15 bg-white/[0.02] px-5 py-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => applyQuickAction('clean')}
                      className="rounded-lg border border-slate-400/20 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-violet-400/50 hover:bg-violet-500/15 transition-colors whitespace-nowrap shrink-0"
                    >
                      Clean spaces
                    </button>
                    <button
                      type="button"
                      onClick={() => applyQuickAction('title')}
                      className="rounded-lg border border-slate-400/20 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-cyan-400/50 hover:bg-cyan-500/15 transition-colors whitespace-nowrap shrink-0"
                    >
                      Title Case
                    </button>
                    <button
                      type="button"
                      onClick={() => applyQuickAction('upper')}
                      className="rounded-lg border border-slate-400/20 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-blue-400/50 hover:bg-blue-500/15 transition-colors whitespace-nowrap shrink-0"
                    >
                      Uppercase
                    </button>
                    <button
                      type="button"
                      onClick={() => applyQuickAction('lower')}
                      className="rounded-lg border border-slate-400/20 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-fuchsia-400/50 hover:bg-fuchsia-500/15 transition-colors whitespace-nowrap shrink-0"
                    >
                      Lowercase
                    </button>
                  </div>

                  <div className="text-xs text-slate-400 tabular-nums">
                    <span className="text-white font-medium">{scratchMetrics.words}</span> words ·{' '}
                    <span className="text-cyan-300 font-medium">{scratchMetrics.characters}</span> chars ·{' '}
                    <span className="text-violet-300 font-medium">{scratchMetrics.lines}</span> lines
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* 4-column studio scope row */}
          <div className="mx-auto mt-16 grid max-w-5xl grid-cols-2 gap-6 border-t border-slate-400/15 pt-10 md:grid-cols-4">
            <ScopeStat value="15" label="Dedicated browser tools" accent="text-white" />
            <ScopeStat value="6" label="Workflow categories" accent="text-cyan-300" />
            <ScopeStat value="Local" label="Private in-browser processing" accent="text-violet-300" />
            <ScopeStat value="Instant" label="Copy & file exports" accent="text-blue-300" />
          </div>
        </div>
      </section>

      {/* Recently Used Tools */}
      {recentTools.length > 0 && (
        <section aria-labelledby="recent-heading" className="border-b border-slate-400/10 bg-[#070B16]/60">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between gap-4">
              <div>
                <h2 id="recent-heading" className="font-display text-2xl font-bold text-white">
                  Recently used tools
                </h2>
                <p className="mt-1 text-sm text-slate-400">
                  Continue directly from your last opened utilities.
                </p>
              </div>
              <button
                type="button"
                onClick={() => clearRecentTools()}
                className="text-xs font-medium text-slate-400 hover:text-cyan-300 transition-colors whitespace-nowrap shrink-0"
              >
                Clear history
              </button>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {recentTools.map((tool) => (
                <ToolCard key={tool.slug} tool={tool} metaLabel="Recent" />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Popular Tools */}
      <section id="popular" aria-labelledby="popular-heading" className="border-b border-slate-400/10">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
          >
            <div>
              <p className="text-xs font-medium text-cyan-300">Featured utilities</p>
              <h2 id="popular-heading" className="mt-1.5 font-display text-3xl font-bold text-white sm:text-4xl">
                Popular tools
              </h2>
              <p className="mt-2 max-w-xl text-sm text-slate-400 sm:text-base">
                The most essential tools for editing, deduplicating, encoding, inspecting, and reviewing text.
              </p>
            </div>
            <Link
              to="/tools"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-cyan-300 hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <span>Browse full directory</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </motion.div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {popularTools.map((tool, index) => (
              <motion.div
                key={tool.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: Math.min(index * 0.04, 0.24), ease: [0.16, 1, 0.3, 1] }}
              >
                <ToolCard tool={tool} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section with Bespoke SVG Illustrations */}
      <section id="categories" aria-labelledby="categories-heading" className="border-b border-slate-400/10 bg-[#070B16]/55">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <p className="text-xs font-medium text-violet-300">Structured workflows</p>
            <h2 id="categories-heading" className="mt-1.5 font-display text-3xl font-bold text-white sm:text-4xl">
              Explore by category
            </h2>
            <p className="mt-2 text-sm text-slate-400 sm:text-base">
              Six specialized tool suites designed for writers, engineers, editors, and analysts.
            </p>
          </motion.div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {TOOL_CATEGORIES.map((category, index) => {
              const items = getToolsByCategory(category.id);
              return (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                >
                  <TiltCard className="h-full">
                    <div className="flex h-full flex-col p-6">
                      <div className="mb-5 rounded-xl border border-slate-400/10 bg-[#050812]/80 px-4 py-3">
                        <CategoryIllustration category={category.id} />
                      </div>

                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="font-display text-lg font-semibold text-white">
                          {category.name}
                        </h3>
                        <span className="text-xs text-slate-400 tabular-nums shrink-0">
                          {items.length} {items.length === 1 ? 'tool' : 'tools'}
                        </span>
                      </div>

                      <p className="mt-2 text-sm leading-relaxed text-slate-400">
                        {category.shortDescription}
                      </p>

                      <ul className="mt-5 flex-1 divide-y divide-slate-400/10 border-t border-slate-400/10">
                        {items.map((tool) => (
                          <li key={tool.slug}>
                            <Link
                              to={`/tools/${tool.slug}`}
                              className="group flex items-center justify-between py-2.5 text-sm font-medium text-slate-200 hover:text-cyan-300 transition-colors"
                            >
                              <span className="truncate">{tool.name}</span>
                              <ArrowRight
                                className="h-3.5 w-3.5 shrink-0 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:text-cyan-300"
                                aria-hidden="true"
                              />
                            </Link>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-4 pt-2">
                        <Link
                          to={`/tools?category=${category.id}`}
                          className="text-xs font-medium text-violet-300 hover:text-cyan-300 transition-colors"
                        >
                          Open {category.name} →
                        </Link>
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Platform Features Section */}
      <section aria-labelledby="features-heading" className="border-b border-slate-400/10">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-medium text-cyan-300">Engineered for precision</p>
            <h2 id="features-heading" className="mt-1.5 font-display text-3xl font-bold text-white sm:text-4xl">
              Built for demanding text workflows
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
              Clean engineering beneath a calm, responsive interface—no sign-up walls, no clutter, no wasted steps.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map(({ Icon, title, description, gradient, accent }, index) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl glass-panel p-6"
              >
                <div
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-400/20 bg-gradient-to-br ${gradient}`}
                >
                  <Icon className={`h-5 w-5 ${accent}`} aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-base font-semibold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="glow-border-animated rounded-3xl p-[1px]">
            <div className="relative overflow-hidden rounded-[23px] bg-gradient-to-br from-[#0F0A24] via-[#090F22] to-[#061322] px-6 py-14 text-center sm:px-12 sm:py-16">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[540px] -translate-x-1/2 rounded-full bg-violet-600/25 blur-3xl"
              />
              <h2 className="relative font-display text-3xl font-bold text-white sm:text-4xl">
                Ready to streamline your next draft?
              </h2>
              <p className="relative mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                Open any of our 15 browser-based tools instantly—from word counting and duplicate cleanup to Unicode
                inspection and paragraph comparison.
              </p>
              <div className="relative mt-8 flex flex-wrap items-center justify-center gap-4">
                <Link
                  to="/tools"
                  className="cta-shimmer inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white"
                >
                  <span>Open tools directory</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/about"
                  className="inline-flex items-center justify-center rounded-xl border border-slate-400/25 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-slate-100 hover:border-cyan-400/45 hover:bg-white/[0.08] transition-colors"
                >
                  About Marfani Technologies
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function ScopeStat({ value, label, accent }: { value: string; label: string; accent: string }) {
  return (
    <div className="text-center md:text-left">
      <div className={`font-display text-3xl font-bold tabular-nums ${accent}`}>{value}</div>
      <div className="mt-1 text-sm text-slate-400">{label}</div>
    </div>
  );
}
