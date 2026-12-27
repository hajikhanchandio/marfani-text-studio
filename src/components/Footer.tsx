import React from 'react';
import { Link } from '../lib/router';
import { TOOL_CATEGORIES, TOOLS } from '../data/tools';
import { BrandLogoMark } from './BrandLogo';

export function Footer() {
  const popularTools = TOOLS.filter((t) => t.popular).slice(0, 6);
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-slate-400/15 bg-[#04060D] text-slate-400">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-500/45 to-transparent"
      />
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link to="/" className="inline-flex items-center gap-2.5 font-display text-lg font-semibold tracking-tight text-white">
              <BrandLogoMark size={32} />
              <span>Marfani Text Studio</span>
            </Link>
            <p className="mt-2.5 text-xs font-medium text-cyan-300">
              A Marfani Technologies Product
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Transform Your Text. Elevate Your Workflow. Counting, cleaning, formatting, conversion, Unicode
              inspection, and document comparison processed locally inside your browser.
            </p>
          </div>

          <div className="md:col-span-2">
            <h2 className="font-display text-sm font-semibold text-white">Studio</h2>
            <ul className="mt-3.5 space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-cyan-300 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/tools" className="hover:text-cyan-300 transition-colors">
                  All Tools
                </Link>
              </li>
              <li>
                <Link to="/#categories" className="hover:text-cyan-300 transition-colors">
                  Categories
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-cyan-300 transition-colors">
                  About
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h2 className="font-display text-sm font-semibold text-white">Categories</h2>
            <ul className="mt-3.5 space-y-2.5 text-sm">
              {TOOL_CATEGORIES.map((category) => (
                <li key={category.id}>
                  <Link
                    to={`/tools?category=${category.id}`}
                    className="hover:text-cyan-300 transition-colors"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-display text-sm font-semibold text-white">Popular Tools</h2>
            <ul className="mt-3.5 space-y-2.5 text-sm">
              {popularTools.map((tool) => (
                <li key={tool.slug}>
                  <Link
                    to={`/tools/${tool.slug}`}
                    className="hover:text-cyan-300 transition-colors"
                  >
                    {tool.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-slate-400/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {currentYear} Marfani Technologies. All rights reserved.</p>
          <p>Client-side text processing · Zero external text uploads</p>
        </div>
      </div>
    </footer>
  );
}
