import React from 'react';
import { Link } from '../lib/router';
import { SeoHead } from '../components/SeoHead';
import { BrandLogoMark } from '../components/BrandLogo';

const ABOUT_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  name: 'About Marfani Text Studio',
  description:
    'Learn about Marfani Text Studio, a focused suite of browser-based text utilities developed by Marfani Technologies.',
  publisher: {
    '@type': 'Organization',
    name: 'Marfani Technologies',
  },
};

export function AboutPage() {
  return (
    <>
      <SeoHead
        title="About – Marfani Text Studio"
        description="Learn how Marfani Text Studio from Marfani Technologies organizes 15 fast, browser-based text utilities in one clean workspace."
        canonicalPath="/about"
        jsonLd={ABOUT_JSON_LD}
      />

      <section className="border-b border-slate-400/10 bg-[#070B16]/60">
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-6 inline-flex items-center gap-3">
            <BrandLogoMark size={44} />
            <span className="text-xs font-medium text-cyan-300">A Marfani Technologies Product</span>
          </div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            About <span className="text-gradient-animated">Marfani Text Studio</span>
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
            Transform Your Text. Elevate Your Workflow. Marfani Text Studio brings essential counting, cleaning,
            formatting, conversion, Unicode inspection, and comparison utilities together in one focused, dark-first
            browser workspace.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <h2 className="font-display text-2xl font-bold text-white">Why one cohesive studio</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
              Writers, editors, researchers, analysts, and developers frequently jump between scattered single-purpose
              websites just to clean pasted whitespace, check a word count, normalize capitalization, decode a URL, or
              compare two revisions. Marfani Text Studio replaces that friction with one consistent environment where
              every utility shares refined controls, readable typography, and direct copy or download actions.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="rounded-2xl glass-panel p-6">
              <h3 className="font-display text-base font-semibold text-white">Local browser processing</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                All text transformations, counts, Unicode inspections, and comparisons run directly inside your browser
                tab. Drafts are never transmitted to external servers for processing.
              </p>
            </div>
            <div className="rounded-2xl glass-panel p-6">
              <h3 className="font-display text-base font-semibold text-white">Recent history on your device</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Only the list of tools you recently opened is stored locally in your browser so you can return quickly.
                Clear it anytime from the homepage.
              </p>
            </div>
            <div className="rounded-2xl glass-panel p-6">
              <h3 className="font-display text-base font-semibold text-white">Built for clarity and comfort</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                High-contrast typography, dark studio editors, keyboard-accessible focus states, and responsive
                layouts keep long editing sessions comfortable across devices.
              </p>
            </div>
            <div className="rounded-2xl glass-panel p-6">
              <h3 className="font-display text-base font-semibold text-white">Zero clutter, zero fake controls</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Every button, toggle, and export action maps to a working local text operation—no placeholder features
                or unnecessary account walls.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 border-t border-slate-400/15 pt-10">
            <Link
              to="/tools"
              className="cta-shimmer inline-flex items-center justify-center rounded-xl px-6 py-3 text-sm font-semibold text-white"
            >
              Explore all 15 tools
            </Link>
            <Link
              to="/"
              className="inline-flex items-center justify-center rounded-xl border border-slate-400/25 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-slate-100 hover:border-cyan-400/45 transition-colors"
            >
              Return home
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
