import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Binary, Code2, GitCompareArrows, Type } from 'lucide-react';

export function HeroFloatingElements() {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none hidden lg:block absolute inset-0 overflow-visible"
      style={{ perspective: '1200px' }}
    >
      {/* Top-left floating 3D typography prism */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="absolute -left-8 top-10 animate-float-slow"
      >
        <div className="glass-panel rounded-2xl px-4 py-3 border border-violet-400/25 shadow-[0_24px_60px_-20px_rgba(124,58,237,0.65)]">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500/35 to-cyan-500/25 border border-violet-400/35">
              <Type className="h-4 w-4 text-violet-200" />
            </div>
            <div>
              <div className="font-display text-sm font-bold text-white leading-none">Aa</div>
              <div className="mt-1 font-mono-editor text-[10px] text-cyan-300">Title Case</div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Bottom-left floating diff comparison prism */}
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.75, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="absolute -left-6 bottom-6 animate-float-alt"
      >
        <div className="glass-panel rounded-2xl px-3.5 py-2.5 border border-cyan-400/25 shadow-[0_20px_50px_-20px_rgba(6,182,212,0.55)]">
          <div className="flex items-center gap-2 text-[11px] font-mono-editor">
            <GitCompareArrows className="h-3.5 w-3.5 text-cyan-300" />
            <span className="text-emerald-300">+4</span>
            <span className="text-rose-300">−1</span>
            <span className="text-slate-400">lines</span>
          </div>
        </div>
      </motion.div>

      {/* Top-right floating Unicode prism */}
      <motion.div
        initial={{ opacity: 0, y: -16, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.75, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
        className="absolute -right-7 -top-4 animate-float-alt"
      >
        <div className="glass-panel rounded-2xl px-3.5 py-2.5 border border-blue-400/25 shadow-[0_24px_55px_-20px_rgba(59,130,246,0.6)]">
          <div className="flex items-center gap-2 text-[11px] font-mono-editor">
            <Binary className="h-3.5 w-3.5 text-blue-300" />
            <span className="text-slate-200">U+00A0</span>
          </div>
        </div>
      </motion.div>

      {/* Bottom-right floating entity encoding shard */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.75, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
        className="absolute -right-5 bottom-12 animate-float-slow"
      >
        <div className="glass-panel rounded-2xl px-3.5 py-2.5 border border-violet-400/25 shadow-[0_20px_50px_-20px_rgba(124,58,237,0.55)]">
          <div className="flex items-center gap-2 text-[11px] font-mono-editor">
            <Code2 className="h-3.5 w-3.5 text-violet-300" />
            <span className="text-violet-200">&amp;amp;</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
