import React from 'react';
import { Link } from '../lib/router';
import { SeoHead } from '../components/SeoHead';

export function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="Page Not Found – Marfani Text Studio"
        description="The requested page could not be found. Browse all text tools in Marfani Text Studio."
        canonicalPath="/404"
      />
      <section className="mx-auto flex min-h-[62vh] max-w-2xl flex-col items-center justify-center px-4 py-20 text-center">
        <p className="font-display text-5xl font-bold text-gradient-animated tabular-nums">404</p>
        <h1 className="mt-3 font-display text-3xl font-bold text-white">Page not found</h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
          The address you entered does not match a tool or page in Marfani Text Studio.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/tools"
            className="cta-shimmer rounded-xl px-5 py-2.5 text-sm font-semibold text-white"
          >
            Browse all tools
          </Link>
          <Link
            to="/"
            className="rounded-xl border border-slate-400/25 bg-white/[0.04] px-5 py-2.5 text-sm font-semibold text-slate-100 hover:border-cyan-400/45 transition-colors"
          >
            Go home
          </Link>
        </div>
      </section>
    </>
  );
}
