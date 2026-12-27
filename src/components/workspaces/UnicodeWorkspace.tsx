import React, { useMemo, useState } from 'react';
import { Check, Copy, Download, RotateCcw, Trash2 } from 'lucide-react';
import type { ToolDefinition } from '../../types/tools';
import { downloadTextFile, inspectUnicode } from '../../lib/textEngine';
import { useClipboard } from '../../hooks/useClipboard';

interface UnicodeWorkspaceProps {
  tool: ToolDefinition;
}

type UnicodeFilter = 'all' | 'non-ascii' | 'hidden';
type NormForm = 'NFC' | 'NFD' | 'NFKC' | 'NFKD';

export function UnicodeWorkspace({ tool }: UnicodeWorkspaceProps) {
  const [input, setInput] = useState(tool.sampleInput);
  const [filter, setFilter] = useState<UnicodeFilter>('all');
  const [normForm, setNormForm] = useState<NormForm>('NFC');
  const { copiedKey, copy } = useClipboard();

  const inspection = useMemo(() => inspectUnicode(input, 500), [input]);

  const filteredItems = useMemo(() => {
    if (filter === 'non-ascii') return inspection.items.filter((item) => !item.isAscii);
    if (filter === 'hidden') return inspection.items.filter((item) => item.isControlOrInvisible || item.isWhitespace);
    return inspection.items;
  }, [inspection.items, filter]);

  const normalizedText = useMemo(() => {
    try {
      return input.normalize(normForm);
    } catch {
      return input;
    }
  }, [input, normForm]);

  const exportCsv = () => {
    const header = 'Index,Character,Code Point,Decimal,UTF-8 Hex,UTF-16 Hex,HTML Entity,Escape,Category';
    const rows = filteredItems.map((item) =>
      [
        item.index,
        `"${item.displayLabel.replace(/"/g, '""')}"`,
        item.codePointHex,
        item.codePointDec,
        `"${item.utf8Hex}"`,
        `"${item.utf16Hex}"`,
        item.htmlEntity,
        `"${item.jsEscape}"`,
        `"${item.categoryLabel}"`,
      ].join(',')
    );
    downloadTextFile(`${tool.filePrefix}.csv`, [header, ...rows].join('\n'), 'text/csv;charset=utf-8');
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-slate-400/10 rounded-2xl glass-panel overflow-hidden">
        <SummaryMetric label="Code points" value={inspection.totalCodePoints.toLocaleString()} accent="text-white" />
        <SummaryMetric label="UTF-16 units" value={inspection.utf16Units.toLocaleString()} accent="text-blue-200" />
        <SummaryMetric label="UTF-8 bytes" value={inspection.utf8Bytes.toLocaleString()} accent="text-cyan-200" />
        <SummaryMetric label="Non-ASCII chars" value={inspection.nonAsciiCount.toLocaleString()} accent="text-violet-300" />
        <SummaryMetric label="Hidden / control" value={inspection.invisibleOrControlCount.toLocaleString()} accent="text-amber-300" />
      </div>

      {/* Input box */}
      <div className="rounded-2xl glass-panel overflow-hidden transition-shadow focus-within:shadow-[0_0_28px_-8px_rgba(34,211,238,0.35)] focus-within:border-cyan-400/40">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-400/15 bg-white/[0.025] px-4 py-3">
          <label htmlFor="unicode-input" className="text-xs font-semibold text-white">
            Text to inspect
          </label>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={exportCsv}
              disabled={filteredItems.length === 0}
              className="cta-shimmer inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-white disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap shrink-0"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Export CSV</span>
            </button>
            <button
              type="button"
              onClick={() => setInput(tool.sampleInput)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-400/20 bg-white/[0.04] px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:bg-white/[0.08] transition-colors whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
            <button
              type="button"
              onClick={() => setInput('')}
              disabled={!input}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-400/20 bg-white/[0.04] px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:border-rose-400/40 hover:text-rose-200 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Clear</span>
            </button>
          </div>
        </div>
        <textarea
          id="unicode-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Paste text containing symbols, accented letters, or hidden whitespace..."
          className="min-h-[140px] w-full resize-y bg-[#060913]/80 p-4 font-mono-editor text-sm leading-relaxed text-slate-100 placeholder:text-slate-500 focus:outline-none"
        />
      </div>

      {/* Normalization comparison */}
      <div className="flex flex-col gap-3 rounded-2xl glass-surface-subtle p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs font-semibold text-white">Normalization form</span>
          <div className="inline-flex items-center rounded-xl border border-slate-400/20 bg-[#060913]/80 p-0.5">
            {(['NFC', 'NFD', 'NFKC', 'NFKD'] as NormForm[]).map((form) => (
              <button
                key={form}
                type="button"
                onClick={() => setNormForm(form)}
                className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-all whitespace-nowrap shrink-0 ${
                  normForm === form
                    ? 'bg-gradient-to-r from-violet-600 to-cyan-600 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {form}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-3 text-xs text-slate-400 tabular-nums">
          <span>
            {normForm} length: <span className="text-slate-100">{Array.from(normalizedText).length}</span> code points
            {normalizedText !== input ? ' · differs from input' : ' · matches input'}
          </span>
          <button
            type="button"
            onClick={() => copy(normalizedText, 'norm')}
            disabled={!normalizedText}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-400/20 bg-white/[0.04] px-2.5 py-1 font-medium text-cyan-300 hover:border-cyan-400/40 hover:text-white disabled:opacity-40 transition-colors whitespace-nowrap shrink-0"
          >
            {copiedKey === 'norm' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copiedKey === 'norm' ? 'Copied' : 'Copy'}</span>
          </button>
        </div>
      </div>

      {/* Inspection table */}
      <div className="rounded-2xl glass-panel overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-400/15 bg-white/[0.025] px-4 py-3">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span className="font-semibold text-white">Character breakdown</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{filteredItems.length} shown</span>
            {inspection.truncated && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-amber-300">First 500 code points inspected</span>
              </>
            )}
          </div>

          <div className="inline-flex items-center rounded-xl border border-slate-400/20 bg-[#060913]/80 p-0.5">
            {(
              [
                { value: 'all', label: 'All' },
                { value: 'non-ascii', label: 'Non-ASCII' },
                { value: 'hidden', label: 'Whitespace & hidden' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setFilter(opt.value)}
                className={`rounded-lg px-3 py-1 text-xs font-medium transition-all whitespace-nowrap shrink-0 ${
                  filter === opt.value
                    ? 'bg-gradient-to-r from-violet-600 to-cyan-600 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto studio-scroll">
          {filteredItems.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-400">
              {input === '' ? 'Paste text above to inspect individual Unicode characters.' : 'No characters match the selected filter.'}
            </div>
          ) : (
            <table className="w-full min-w-[760px] text-left text-xs">
              <thead className="border-b border-slate-400/15 bg-white/[0.02] text-slate-400">
                <tr>
                  <th className="py-2.5 pl-4 pr-3 font-medium">#</th>
                  <th className="py-2.5 px-3 font-medium">Glyph</th>
                  <th className="py-2.5 px-3 font-medium">Code point</th>
                  <th className="py-2.5 px-3 font-medium">UTF-8 bytes</th>
                  <th className="py-2.5 px-3 font-medium">UTF-16</th>
                  <th className="py-2.5 px-3 font-medium">HTML</th>
                  <th className="py-2.5 px-3 font-medium">Escape</th>
                  <th className="py-2.5 px-3 font-medium">Category</th>
                  <th className="py-2.5 pl-3 pr-4 font-medium text-right">Copy</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-400/10">
                {filteredItems.map((item) => (
                  <tr
                    key={`${item.index}-${item.codePointHex}`}
                    className={`hover:bg-white/[0.04] transition-colors ${item.isControlOrInvisible ? 'bg-amber-500/[0.07]' : ''}`}
                  >
                    <td className="py-2.5 pl-4 pr-3 text-slate-500 tabular-nums">{item.index + 1}</td>
                    <td className="py-2.5 px-3 font-mono-editor font-semibold text-white">
                      {item.displayLabel}
                    </td>
                    <td className="py-2.5 px-3 font-mono-editor text-cyan-300 tabular-nums">
                      {item.codePointHex}
                    </td>
                    <td className="py-2.5 px-3 font-mono-editor text-slate-300 tabular-nums">{item.utf8Hex}</td>
                    <td className="py-2.5 px-3 font-mono-editor text-slate-300 tabular-nums">{item.utf16Hex}</td>
                    <td className="py-2.5 px-3 font-mono-editor text-violet-300">{item.htmlEntity}</td>
                    <td className="py-2.5 px-3 font-mono-editor text-slate-300">{item.jsEscape}</td>
                    <td className="py-2.5 px-3 text-slate-400">{item.categoryLabel}</td>
                    <td className="py-2.5 pl-3 pr-4 text-right">
                      <button
                        type="button"
                        onClick={() => copy(item.codePointHex, `cp-${item.index}`)}
                        className="font-medium text-cyan-300 hover:text-white transition-colors whitespace-nowrap"
                      >
                        {copiedKey === `cp-${item.index}` ? 'Copied' : 'Code'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

function SummaryMetric({ label, value, accent }: { label: string; value: string; accent: string }) {
  return (
    <div className="px-4 py-3.5">
      <div className="text-xs text-slate-400">{label}</div>
      <div className={`mt-1 font-display text-xl font-semibold tabular-nums ${accent}`}>{value}</div>
    </div>
  );
}
