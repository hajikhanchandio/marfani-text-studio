import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { Link, useRouter } from '../lib/router';
import { TOOL_CATEGORIES, getToolsByCategory } from '../data/tools';
import { BrandLogoMark } from './BrandLogo';
import { ToolIconBadge } from './ToolIcon';

export function Navbar() {
  const { pathname } = useRouter();
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (menuContainerRef.current && !menuContainerRef.current.contains(e.target as Node)) {
        setMegaOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-[#05060C]/85 backdrop-blur-xl border-b border-slate-400/15 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.9)]'
          : 'bg-[#05060C]/55 backdrop-blur-md border-b border-slate-400/10'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand mark + wordmark */}
        <Link
          to="/"
          onClick={() => {
            setMegaOpen(false);
            setMobileOpen(false);
          }}
          className="inline-flex items-center gap-2.5 font-display text-base sm:text-lg font-semibold tracking-tight text-white hover:text-cyan-200 transition-colors whitespace-nowrap shrink-0"
        >
          <BrandLogoMark size={30} />
          <span>Marfani Text Studio</span>
        </Link>

        {/* Zone 2: Concise single-line nav links + Tools Mega Menu */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300">
          <div ref={menuContainerRef} className="relative">
            <button
              type="button"
              onClick={() => setMegaOpen((prev) => !prev)}
              aria-expanded={megaOpen}
              aria-haspopup="true"
              className={`inline-flex items-center gap-1.5 py-1 transition-colors whitespace-nowrap shrink-0 ${
                megaOpen || pathname === '/tools' || pathname.startsWith('/tools/')
                  ? 'text-cyan-300'
                  : 'hover:text-white'
              }`}
            >
              <span>Tools</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${megaOpen ? 'rotate-180 text-cyan-300' : 'text-slate-400'}`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence>
              {megaOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.985 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="fixed left-1/2 top-16 z-50 w-[min(92vw,960px)] -translate-x-1/2 pt-2"
                >
                  <div className="rounded-2xl border border-slate-400/20 bg-[#080C1A]/95 p-6 backdrop-blur-2xl shadow-[0_32px_90px_-16px_rgba(0,0,0,0.95),0_0_0_1px_rgba(124,58,237,0.18)]">
                    <div className="grid grid-cols-2 gap-6 lg:grid-cols-3">
                      {TOOL_CATEGORIES.map((category) => {
                        const tools = getToolsByCategory(category.id);
                        return (
                          <div key={category.id} className="space-y-2.5">
                            <Link
                              to={`/tools?category=${category.id}`}
                              onClick={() => setMegaOpen(false)}
                              className="flex items-center justify-between text-xs font-semibold text-cyan-300 hover:text-cyan-200 transition-colors"
                            >
                              <span>{category.name}</span>
                              <span className="text-slate-500 tabular-nums">{tools.length}</span>
                            </Link>
                            <ul className="space-y-1">
                              {tools.map((tool) => (
                                <li key={tool.slug}>
                                  <Link
                                    to={`/tools/${tool.slug}`}
                                    onClick={() => setMegaOpen(false)}
                                    className="group flex items-center gap-2.5 rounded-xl px-2 py-1.5 hover:bg-white/5 transition-colors"
                                  >
                                    <ToolIconBadge slug={tool.slug} size="sm" />
                                    <span className="text-sm text-slate-200 group-hover:text-white transition-colors truncate">
                                      {tool.shortName}
                                    </span>
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        );
                      })}
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-slate-400/15 pt-4 text-xs">
                      <span className="text-slate-400">
                        15 browser-native text utilities · Local client-side processing
                      </span>
                      <Link
                        to="/tools"
                        onClick={() => setMegaOpen(false)}
                        className="inline-flex items-center gap-1.5 font-medium text-cyan-300 hover:text-white transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>Explore full directory</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            to="/#categories"
            className="whitespace-nowrap shrink-0 py-1 hover:text-white transition-colors"
          >
            Categories
          </Link>
          <Link
            to="/#popular"
            className="whitespace-nowrap shrink-0 py-1 hover:text-white transition-colors"
          >
            Popular
          </Link>
          <Link
            to="/about"
            className={`whitespace-nowrap shrink-0 py-1 transition-colors ${
              pathname === '/about' ? 'text-cyan-300' : 'hover:text-white'
            }`}
          >
            About
          </Link>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/tools/word-counter"
            className="cta-shimmer hidden sm:inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0"
          >
            Open Workspace
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex md:hidden items-center justify-center rounded-lg border border-slate-400/20 bg-white/5 p-2 text-slate-200 hover:bg-white/10 transition-colors"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden overflow-hidden border-t border-slate-400/15 bg-[#070B17]/95 backdrop-blur-2xl"
          >
            <nav aria-label="Mobile" className="mx-auto max-w-7xl px-4 py-4 flex flex-col gap-1">
              <Link
                to="/tools"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/5 hover:text-cyan-300 transition-colors"
              >
                All Tools Directory
              </Link>
              <Link
                to="/#categories"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/5 hover:text-cyan-300 transition-colors"
              >
                Categories
              </Link>
              <Link
                to="/#popular"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/5 hover:text-cyan-300 transition-colors"
              >
                Popular Tools
              </Link>
              <Link
                to="/about"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/5 hover:text-cyan-300 transition-colors"
              >
                About
              </Link>

              <div className="mt-2 grid grid-cols-2 gap-2 border-t border-slate-400/15 pt-3">
                {TOOL_CATEGORIES.map((category) => (
                  <Link
                    key={category.id}
                    to={`/tools?category=${category.id}`}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg border border-slate-400/15 bg-white/[0.03] px-3 py-2 text-xs text-slate-300 hover:border-cyan-400/40 hover:text-white transition-colors"
                  >
                    {category.name}
                  </Link>
                ))}
              </div>

              <div className="pt-3 mt-2 border-t border-slate-400/15">
                <Link
                  to="/tools/word-counter"
                  onClick={() => setMobileOpen(false)}
                  className="cta-shimmer flex w-full items-center justify-center rounded-lg px-4 py-2.5 text-sm font-medium text-white"
                >
                  Open Workspace
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
