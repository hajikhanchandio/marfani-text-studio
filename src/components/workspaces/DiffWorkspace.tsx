import React, { useMemo, useState } from 'react';
import { ArrowLeftRight, Check, Copy, Download, RotateCcw, Trash2 } from 'lucide-react';
import type { DiffToken, ToolDefinition } from '../../types/tools';
import {
  compareParagraphs,
  computeLineDiff,
  computeTextMetrics,
  downloadTextFile,
  formatUnifiedDiff,
} from '../../lib/textEngine';
import { useClipboard } from '../../hooks/useClipboard';

interface DiffWorkspaceProps {
  tool: ToolDefinition;
}

export function DiffWorkspace({ tool }: DiffWorkspaceProps) {
  const isParagraphMode = tool.workspaceType === 'paragraph-compare';
  const [leftText, setLeftText] = useState(tool.sampleInput);
  const [rightText, setRightText] = useState(tool.sampleInputSecondary ?? '');
  const [ignoreCase, setIgnoreCase] = useState(false);
  const [ignoreWhitespace, setIgnoreWhitespace] = useState(false);
  const [viewMode, setViewMode] = useState<'unified' | 'side-by-side'>('unified');
  const [paraFilter, setParaFilter] = useState<'all' | 'modified' | 'changes' | 'identical'>('all');
  const { copiedKey, copy } = useClipboard();

  const leftMetrics = useMemo(() => computeTextMetrics(leftText), [leftText]);
  const rightMetrics = useMemo(() => computeTextMetrics(rightText), [rightText]);

  const lineDiff = useMemo(
    () =>
      isParagraphMode
        ? { lines: [], added: 0, removed: 0, unchanged: 0 }
        : computeLineDiff(leftText, rightText, { ignoreCase, ignoreWhitespace }),
    [isParagraphMode, leftText, rightText, ignoreCase, ignoreWhitespace]
  );

  const paraDiff = useMemo(
    () =>
      isParagraphMode
        ? compareParagraphs(leftText, rightText, { ignoreCase, trimSpaces: ignoreWhitespace })
        : {
            rows: [],
            identicalCount: 0,
            modifiedCount: 0,
            addedCount: 0,
            removedCount: 0,
            overallSimilarity: 0,
          },
    [isParagraphMode, leftText, rightText, ignoreCase, ignoreWhitespace]
  );

  const filteredParagraphRows = useMemo(() => {
    if (paraFilter === 'modified') return paraDiff.rows.filter((r) => r.status === 'modified');
    if (paraFilter === 'changes') return paraDiff.rows.filter((r) => r.status !== 'identical');
    if (paraFilter === 'identical') return paraDiff.rows.filter((r) => r.status === 'identical');
    return paraDiff.rows;
  }, [paraDiff.rows, paraFilter]);

  const buildDownloadReport = () => {
    if (!isParagraphMode) {
      return formatUnifiedDiff(lineDiff.lines);
    }
    const header = [
      'Paragraph Comparison Report — Marfani Text Studio',
      `Overall similarity: ${paraDiff.overallSimilarity}%`,
      `Modified: ${paraDiff.modifiedCount} | Added: ${paraDiff.addedCount} | Removed: ${paraDiff.removedCount} | Identical: ${paraDiff.identicalCount}`,
      '',
    ];
    const body = paraDiff.rows.map(
      (row) =>
        `Paragraph ${row.index} [${row.status.toUpperCase()} · ${row.similarity}% · Word delta: ${
          row.wordDelta >= 0 ? `+${row.wordDelta}` : row.wordDelta
        }]\nOriginal: ${row.leftText || '(none)'}\nRevised:  ${row.rightText || '(none)'}\n`
    );
    return [...header, ...body].join('\n');
  };

  const handleSwap = () => {
    setLeftText(rightText);
    setRightText(leftText);
  };

  const handleReset = () => {
    setLeftText(tool.sampleInput);
    setRightText(tool.sampleInputSecondary ?? '');
    setIgnoreCase(false);
    setIgnoreWhitespace(false);
    setParaFilter('all');
  };

  const handleClear = () => {
    setLeftText('');
    setRightText('');
  };

  const reportText = useMemo(
    () => (isParagraphMode ? buildDownloadReport() : formatUnifiedDiff(lineDiff.lines)),
    [isParagraphMode, lineDiff.lines, paraDiff]
  );

  return (
    <div className="space-y-6">
      {/* Summary bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-400/10 rounded-2xl glass-panel overflow-hidden">
        {isParagraphMode ? (
          <>
            <StatCell label="Overall similarity" value={`${paraDiff.overallSimilarity}%`} accent="cyan" />
            <StatCell label="Modified" value={paraDiff.modifiedCount.toLocaleString()} accent="amber" />
            <StatCell label="Added / removed" value={`${paraDiff.addedCount} / ${paraDiff.removedCount}`} accent="violet" />
            <StatCell label="Identical" value={paraDiff.identicalCount.toLocaleString()} accent="green" />
          </>
        ) : (
          <>
            <StatCell label="Lines added" value={lineDiff.added.toLocaleString()} accent="green" />
            <StatCell label="Lines removed" value={lineDiff.removed.toLocaleString()} accent="rose" />
            <StatCell label="Lines unchanged" value={lineDiff.unchanged.toLocaleString()} />
            <StatCell
              label="Word delta"
              value={`${rightMetrics.words - leftMetrics.words >= 0 ? '+' : ''}${
                rightMetrics.words - leftMetrics.words
              }`}
              accent="cyan"
            />
          </>
        )}
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl glass-surface-subtle px-4 py-3">
        <div className="flex flex-wrap items-center gap-5">
          <label className="inline-flex cursor-pointer items-center gap-2 select-none text-xs font-medium text-slate-300 hover:text-white transition-colors">
            <input
              type="checkbox"
              checked={ignoreCase}
              onChange={(e) => setIgnoreCase(e.target.checked)}
              className="h-4 w-4 rounded border-slate-500 bg-slate-900 accent-cyan-400"
            />
            Ignore case
          </label>
          <label className="inline-flex cursor-pointer items-center gap-2 select-none text-xs font-medium text-slate-300 hover:text-white transition-colors">
            <input
              type="checkbox"
              checked={ignoreWhitespace}
              onChange={(e) => setIgnoreWhitespace(e.target.checked)}
              className="h-4 w-4 rounded border-slate-500 bg-slate-900 accent-cyan-400"
            />
            Ignore extra whitespace
          </label>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleSwap}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-400/20 bg-white/[0.04] px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:border-cyan-400/40 hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeftRight className="h-3.5 w-3.5" />
            <span>Swap sides</span>
          </button>
          <button
            type="button"
            onClick={() => copy(reportText, 'diff')}
            disabled={!leftText && !rightText}
            className="cta-shimmer inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-medium text-white disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap shrink-0"
          >
            {copiedKey === 'diff' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copiedKey === 'diff' ? 'Copied' : 'Copy report'}</span>
          </button>
          <button
            type="button"
            onClick={() => downloadTextFile(`${tool.filePrefix}.txt`, reportText)}
            disabled={!leftText && !rightText}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-400/20 bg-white/[0.04] px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:border-cyan-400/40 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-400/20 bg-white/[0.04] px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:bg-white/[0.08] transition-colors whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>
          <button
            type="button"
            onClick={handleClear}
            disabled={!leftText && !rightText}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-400/20 bg-white/[0.04] px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:border-rose-400/40 hover:text-rose-200 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Clear</span>
          </button>
        </div>
      </div>

      {/* Editors */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="flex flex-col rounded-2xl glass-panel overflow-hidden transition-shadow focus-within:shadow-[0_0_24px_-8px_rgba(244,63,94,0.3)]">
          <div className="flex items-center justify-between border-b border-slate-400/15 bg-white/[0.025] px-4 py-3">
            <label htmlFor="diff-left" className="text-xs font-semibold text-white">
              Original text
            </label>
            <span className="text-xs text-slate-400 tabular-nums">
              {leftMetrics.words} words · {isParagraphMode ? `${leftMetrics.paragraphs} paragraphs` : `${leftMetrics.lines} lines`}
            </span>
          </div>
          <textarea
            id="diff-left"
            value={leftText}
            onChange={(e) => setLeftText(e.target.value)}
            placeholder={isParagraphMode ? 'Paste original paragraphs separated by blank lines...' : 'Paste original text...'}
            className="min-h-[220px] w-full resize-y bg-[#060913]/80 p-4 font-mono-editor text-sm leading-relaxed text-slate-100 placeholder:text-slate-500 focus:outline-none"
          />
        </div>

        <div className="flex flex-col rounded-2xl glass-panel overflow-hidden transition-shadow focus-within:shadow-[0_0_24px_-8px_rgba(16,185,129,0.3)]">
          <div className="flex items-center justify-between border-b border-slate-400/15 bg-white/[0.025] px-4 py-3">
            <label htmlFor="diff-right" className="text-xs font-semibold text-white">
              Revised text
            </label>
            <span className="text-xs text-slate-400 tabular-nums">
              {rightMetrics.words} words · {isParagraphMode ? `${rightMetrics.paragraphs} paragraphs` : `${rightMetrics.lines} lines`}
            </span>
          </div>
          <textarea
            id="diff-right"
            value={rightText}
            onChange={(e) => setRightText(e.target.value)}
            placeholder={isParagraphMode ? 'Paste revised paragraphs separated by blank lines...' : 'Paste revised text...'}
            className="min-h-[220px] w-full resize-y bg-[#060913]/80 p-4 font-mono-editor text-sm leading-relaxed text-slate-100 placeholder:text-slate-500 focus:outline-none"
          />
        </div>
      </div>

      {/* Results panel */}
      <div className="rounded-2xl glass-panel overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-400/15 bg-white/[0.025] px-4 py-3">
          <h2 className="text-xs font-semibold text-white">
            {isParagraphMode ? 'Paragraph-by-paragraph comparison' : 'Difference output'}
          </h2>

          {isParagraphMode ? (
            <div className="inline-flex items-center rounded-xl border border-slate-400/20 bg-[#060913]/80 p-0.5">
              {(
                [
                  { value: 'all', label: 'All' },
                  { value: 'changes', label: 'Changes only' },
                  { value: 'modified', label: 'Modified' },
                  { value: 'identical', label: 'Identical' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setParaFilter(opt.value)}
                  className={`rounded-lg px-3 py-1 text-xs font-medium transition-all whitespace-nowrap shrink-0 ${
                    paraFilter === opt.value
                      ? 'bg-gradient-to-r from-violet-600 to-cyan-600 text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          ) : (
            <div className="inline-flex items-center rounded-xl border border-slate-400/20 bg-[#060913]/80 p-0.5">
              <button
                type="button"
                onClick={() => setViewMode('unified')}
                className={`rounded-lg px-3 py-1 text-xs font-medium transition-all whitespace-nowrap shrink-0 ${
                  viewMode === 'unified'
                    ? 'bg-gradient-to-r from-violet-600 to-cyan-600 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Unified
              </button>
              <button
                type="button"
                onClick={() => setViewMode('side-by-side')}
                className={`rounded-lg px-3 py-1 text-xs font-medium transition-all whitespace-nowrap shrink-0 ${
                  viewMode === 'side-by-side'
                    ? 'bg-gradient-to-r from-violet-600 to-cyan-600 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Side by side
              </button>
            </div>
          )}
        </div>

        {!isParagraphMode ? (
          lineDiff.lines.length === 0 ? (
            <p className="p-8 text-center text-sm text-slate-400">Paste text into both editors above to compare differences.</p>
          ) : viewMode === 'unified' ? (
            <div className="overflow-x-auto studio-scroll divide-y divide-slate-400/10 font-mono-editor text-xs">
              {lineDiff.lines.map((line, idx) => (
                <div
                  key={idx}
                  className={`flex items-start ${
                    line.type === 'insert'
                      ? 'bg-emerald-500/12 text-emerald-100'
                      : line.type === 'delete'
                        ? 'bg-rose-500/12 text-rose-100'
                        : 'bg-transparent text-slate-300'
                  }`}
                >
                  <span className="w-10 shrink-0 select-none border-r border-slate-400/10 px-2 py-1.5 text-right text-slate-500 tabular-nums">
                    {line.leftLineNo ?? ''}
                  </span>
                  <span className="w-10 shrink-0 select-none border-r border-slate-400/10 px-2 py-1.5 text-right text-slate-500 tabular-nums">
                    {line.rightLineNo ?? ''}
                  </span>
                  <span className="w-6 shrink-0 select-none py-1.5 text-center font-semibold">
                    {line.type === 'insert' ? '+' : line.type === 'delete' ? '−' : ' '}
                  </span>
                  <pre className="flex-1 whitespace-pre-wrap break-words py-1.5 pr-4">
                    {line.tokens && line.type !== 'equal' ? <InlineTokens tokens={line.tokens} mode={line.type} /> : line.text || ' '}
                  </pre>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-400/15 font-mono-editor text-xs">
              <div className="divide-y divide-slate-400/10">
                {lineDiff.lines
                  .filter((l) => l.type !== 'insert')
                  .map((line, idx) => (
                    <div
                      key={idx}
                      className={`flex items-start ${
                        line.type === 'delete' ? 'bg-rose-500/12 text-rose-100' : 'text-slate-300'
                      }`}
                    >
                      <span className="w-10 shrink-0 select-none border-r border-slate-400/10 px-2 py-1.5 text-right text-slate-500 tabular-nums">
                        {line.leftLineNo ?? ''}
                      </span>
                      <pre className="flex-1 whitespace-pre-wrap break-words px-3 py-1.5">
                        {line.tokens ? <InlineTokens tokens={line.tokens} mode="delete" /> : line.text || ' '}
                      </pre>
                    </div>
                  ))}
              </div>
              <div className="divide-y divide-slate-400/10">
                {lineDiff.lines
                  .filter((l) => l.type !== 'delete')
                  .map((line, idx) => (
                    <div
                      key={idx}
                      className={`flex items-start ${
                        line.type === 'insert' ? 'bg-emerald-500/12 text-emerald-100' : 'text-slate-300'
                      }`}
                    >
                      <span className="w-10 shrink-0 select-none border-r border-slate-400/10 px-2 py-1.5 text-right text-slate-500 tabular-nums">
                        {line.rightLineNo ?? ''}
                      </span>
                      <pre className="flex-1 whitespace-pre-wrap break-words px-3 py-1.5">
                        {line.tokens ? <InlineTokens tokens={line.tokens} mode="insert" /> : line.text || ' '}
                      </pre>
                    </div>
                  ))}
              </div>
            </div>
          )
        ) : filteredParagraphRows.length === 0 ? (
          <p className="p-8 text-center text-sm text-slate-400">
            {paraDiff.rows.length === 0
              ? 'Paste paragraphs separated by blank lines into both editors above.'
              : 'No paragraphs match the selected filter.'}
          </p>
        ) : (
          <div className="divide-y divide-slate-400/15">
            {filteredParagraphRows.map((row) => (
              <div key={row.index} className="p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 text-slate-400">
                    <span className="font-display font-semibold text-white">Paragraph {row.index}</span>
                    <span aria-hidden="true">·</span>
                    <span
                      className={
                        row.status === 'identical'
                          ? 'text-emerald-300 font-medium'
                          : row.status === 'modified'
                            ? 'text-amber-300 font-medium'
                            : row.status === 'added'
                              ? 'text-cyan-300 font-medium'
                              : 'text-rose-300 font-medium'
                      }
                    >
                      {row.status.charAt(0).toUpperCase() + row.status.slice(1)}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-400 tabular-nums">
                    <span>Similarity {row.similarity}%</span>
                    <span aria-hidden="true">·</span>
                    <span>
                      Words {row.wordDelta >= 0 ? `+${row.wordDelta}` : row.wordDelta}
                    </span>
                  </div>
                </div>

                <div className="mt-3 text-sm leading-relaxed text-slate-100">
                  {row.status === 'identical' ? (
                    <p className="text-slate-300">{row.rightText}</p>
                  ) : (
                    <p>
                      <InlineTokens tokens={row.tokens} mode="both" />
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function InlineTokens({ tokens, mode }: { tokens: DiffToken[]; mode: 'insert' | 'delete' | 'both' }) {
  return (
    <>
      {tokens.map((tok, i) => {
        if (tok.type === 'equal') return <span key={i}>{tok.value}</span>;
        if (tok.type === 'insert' && (mode === 'insert' || mode === 'both')) {
          return (
            <mark key={i} className="rounded bg-emerald-400/25 px-0.5 text-emerald-100">
              {tok.value}
            </mark>
          );
        }
        if (tok.type === 'delete' && (mode === 'delete' || mode === 'both')) {
          return (
            <mark key={i} className="rounded bg-rose-400/25 px-0.5 text-rose-100 line-through">
              {tok.value}
            </mark>
          );
        }
        return null;
      })}
    </>
  );
}

function StatCell({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: 'green' | 'rose' | 'amber' | 'violet' | 'cyan';
}) {
  const colorClass =
    accent === 'green'
      ? 'text-emerald-300'
      : accent === 'rose'
        ? 'text-rose-300'
        : accent === 'amber'
          ? 'text-amber-300'
          : accent === 'violet'
            ? 'text-violet-300'
            : accent === 'cyan'
              ? 'text-cyan-300'
              : 'text-white';

  return (
    <div className="px-4 py-3.5">
      <div className="text-xs text-slate-400">{label}</div>
      <div className={`mt-1 font-display text-xl font-semibold tabular-nums ${colorClass}`}>{value}</div>
    </div>
  );
}
