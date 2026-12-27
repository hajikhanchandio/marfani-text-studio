import React, { useEffect, useMemo } from 'react';
import { ChevronRight } from 'lucide-react';
import type { ToolDefinition } from '../types/tools';
import { getCategoryById, getRelatedTools } from '../data/tools';
import { Link } from '../lib/router';
import { recordRecentTool } from '../lib/storage';
import { SeoHead } from '../components/SeoHead';
import { ToolCard } from '../components/ToolCard';
import { ToolIconBadge, getCategoryAccent } from '../components/ToolIcon';
import { CounterWorkspace } from '../components/workspaces/CounterWorkspace';
import { TransformWorkspace } from '../components/workspaces/TransformWorkspace';
import { UnicodeWorkspace } from '../components/workspaces/UnicodeWorkspace';
import { DiffWorkspace } from '../components/workspaces/DiffWorkspace';

interface ToolPageProps {
  tool: ToolDefinition;
}

export function ToolPage({ tool }: ToolPageProps) {
  const category = getCategoryById(tool.category);
  const accent = getCategoryAccent(tool.category);
  const related = useMemo(() => getRelatedTools(tool, 3), [tool]);

  useEffect(() => {
    recordRecentTool(tool.slug);
  }, [tool.slug]);

  const jsonLd = useMemo(() => {
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: tool.name,
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'All',
        description: tool.seoDescription,
        url: `${origin}/tools/${tool.slug}`,
        isPartOf: {
          '@type': 'WebSite',
          name: 'Marfani Text Studio',
        },
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
          { '@type': 'ListItem', position: 2, name: 'Tools', item: `${origin}/tools` },
          { '@type': 'ListItem', position: 3, name: tool.name, item: `${origin}/tools/${tool.slug}` },
        ],
      },
    ];
  }, [tool]);

  return (
    <>
      <SeoHead
        title={tool.seoTitle}
        description={tool.seoDescription}
        canonicalPath={`/tools/${tool.slug}`}
        jsonLd={jsonLd}
      />

      {/* Tool Header */}
      <section className="border-b border-slate-400/10 bg-[#070B16]/60">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-slate-400">
            <Link to="/" className="hover:text-cyan-300 transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-600" aria-hidden="true" />
            <Link to="/tools" className="hover:text-cyan-300 transition-colors">
              Tools
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-600" aria-hidden="true" />
            <Link to={`/tools?category=${category.id}`} className="hover:text-cyan-300 transition-colors">
              {category.name}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-600" aria-hidden="true" />
            <span className="font-medium text-slate-200">{tool.name}</span>
          </nav>

          <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-5">
            <ToolIconBadge slug={tool.slug} size="lg" />
            <div>
              <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {tool.name}
              </h1>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
                {tool.description}
              </p>
              <p className="mt-2 text-xs text-slate-400">
                <span className={accent}>{category.name}</span> · Local browser processing · Marfani Text Studio
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Active Workspace */}
      <section className="border-b border-slate-400/10">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
          {tool.workspaceType === 'counter' && <CounterWorkspace key={tool.slug} tool={tool} />}
          {tool.workspaceType === 'transform' && <TransformWorkspace key={tool.slug} tool={tool} />}
          {tool.workspaceType === 'unicode' && <UnicodeWorkspace key={tool.slug} tool={tool} />}
          {(tool.workspaceType === 'diff' || tool.workspaceType === 'paragraph-compare') && (
            <DiffWorkspace key={tool.slug} tool={tool} />
          )}
        </div>
      </section>

      {/* Usage Guide & FAQ */}
      <section className="border-b border-slate-400/10 bg-[#070B16]/50">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6 rounded-2xl glass-panel p-6 sm:p-7">
              <h2 className="font-display text-xl font-bold text-white">
                How to use {tool.name}
              </h2>
              <ol className="mt-5 space-y-3.5">
                {tool.usageSteps.map((step, index) => (
                  <li key={index} className="flex gap-3 text-sm leading-relaxed text-slate-300">
                    <span className="font-display font-semibold text-cyan-300 tabular-nums shrink-0">
                      0{index + 1}.
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="lg:col-span-6 rounded-2xl glass-panel p-6 sm:p-7">
              <h2 className="font-display text-xl font-bold text-white">
                Common questions
              </h2>
              <dl className="mt-4 divide-y divide-slate-400/15 border-t border-slate-400/15">
                {tool.faqs.map((faq) => (
                  <div key={faq.question} className="py-4">
                    <dt className="font-display text-sm font-semibold text-white">
                      {faq.question}
                    </dt>
                    <dd className="mt-1.5 text-sm leading-relaxed text-slate-400">
                      {faq.answer}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Related Tools */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-display text-2xl font-bold text-white">Related tools</h2>
            <Link to="/tools" className="text-sm font-medium text-cyan-300 hover:underline whitespace-nowrap shrink-0">
              All tools
            </Link>
          </div>
          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ToolCard key={item.slug} tool={item} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
