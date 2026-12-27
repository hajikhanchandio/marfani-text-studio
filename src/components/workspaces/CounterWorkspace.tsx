import React, { useMemo, useState } from 'react';
import { Check, Copy, Download, RotateCcw, Trash2 } from 'lucide-react';
import type { ToolDefinition } from '../../types/tools';
import { computeTextMetrics, downloadTextFile, formatReadingTime } from '../../lib/textEngine';
import { useClipboard } from '../../hooks/useClipboard';
import { StatsStrip } from '../StatsStrip';

interface CounterWorkspaceProps {
  tool: ToolDefinition;
}

const CHARACTER_BENCHMARKS = [
  { label: 'SEO title guideline', limit: 60 },
  { label: 'Meta description guideline', limit: 160 },
  { label: 'SMS single segment (GSM)', limit: 160 },
  { label: 'Short social post', limit: 280 },
];

export function CounterWorkspace({ tool }: CounterWorkspaceProps) {
  const [input, setInput] = useState(tool.sampleInput);
  const [useMono, setUseMono] = useState(tool.slug === 'line-counter');
  const { copiedKey, copy } = useClipboard();

  const metrics = useMemo(() => computeTextMetrics(input), [input]);

  const buildReport = () => {
    const lines = [
      `${tool.name} — Marfani Text Studio`,
      `Generated: ${new Date().toLocaleString()}`,
      '',
      `Words: ${metrics.words}`,
      `Unique words: ${metrics.uniqueWords}`,
      `Characters (with spaces): ${metrics.characters}`,
      `Characters (without spaces): ${metrics.charactersNoSpaces}`,
      `UTF-8 bytes: ${metrics.utf8Bytes}`,
      `Lines (total): ${metrics.lines}`,
      `Lines (non-empty): ${metrics.nonEmptyLines}`,
      `Lines (blank): ${metrics.blankLines}`,
      `Longest line length: ${metrics.longestLineLength}`,
      `Paragraphs: ${metrics.paragraphs}`,
      `Sentences: ${metrics.sentences}`,
      `Estimated reading time: ${formatReadingTime(metrics.readingTimeMinutes)}`,
      `Estimated speaking time: ${formatReadingTime(metrics.speakingTimeMinutes)}`,
    ];
    return lines.join('\n');
  };

  return (
    <div className="space-y-6">
      <StatsStrip metrics={metrics} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Editor pane */}
        <div className="lg:col-span-8 flex flex-col rounded-2xl glass-panel overflow-hidden transition-shadow focus-within:shadow-[0_0_32px_-8px_rgba(34,211,238,0.35)] focus-within:border-cyan-400/40">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-400/15 bg-white/[0.025] px-4 py-3">
            <label htmlFor="counter-editor" className="text-xs font-semibold text-white">
              Text input
            </label>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setUseMono((prev) => !prev)}
                className="rounded-lg border border-slate-400/20 bg-white/[0.04] px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:border-slate-300/35 hover:bg-white/[0.08] transition-colors whitespace-nowrap shrink-0"
              >
                {useMono ? 'Sans font' : 'Mono font'}
              </button>
              <button
                type="button"
                onClick={() => copy(buildReport(), 'summary')}
                disabled={!input}
                className="cta-shimmer inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-white disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap shrink-0"
              >
                {copiedKey === 'summary' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copiedKey === 'summary' ? 'Copied summary' : 'Copy summary'}</span>
              </button>
              <button
                type="button"
                onClick={() => downloadTextFile(`${tool.filePrefix}.txt`, buildReport())}
                disabled={!input}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-400/20 bg-white/[0.04] px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:border-cyan-400/40 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download</span>
              </button>
              <button
                type="button"
                onClick={() => setInput(tool.sampleInput)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-400/20 bg-white/[0.04] px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:border-slate-300/35 hover:text-white transition-colors whitespace-nowrap shrink-0"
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
            id="counter-editor"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Start typing or paste your text here for live counts..."
            spellCheck={tool.slug !== 'line-counter'}
            className={`min-h-[380px] w-full resize-y bg-[#060913]/80 p-5 text-[15px] leading-relaxed text-slate-100 placeholder:text-slate-500 focus:outline-none ${
              useMono ? 'font-mono-editor text-sm' : 'font-sans'
            }`}
          />

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-400/15 bg-white/[0.025] px-4 py-2.5 text-xs text-slate-400 tabular-nums">
            <span>
              <span className="text-slate-200">{metrics.words.toLocaleString()}</span> words ·{' '}
              <span className="text-cyan-300">{metrics.characters.toLocaleString()}</span> characters ·{' '}
              <span className="text-violet-300">{metrics.utf8Bytes.toLocaleString()}</span> bytes
            </span>
            <button
              type="button"
              onClick={() => copy(input, 'text')}
              disabled={!input}
              className="font-medium text-cyan-300 hover:text-white disabled:opacity-40 transition-colors"
            >
              {copiedKey === 'text' ? 'Text copied' : 'Copy text'}
            </button>
          </div>
        </div>

        {/* Detailed breakdown panel */}
        <div className="lg:col-span-4 flex flex-col rounded-2xl glass-panel overflow-hidden">
          <div className="border-b border-slate-400/15 bg-white/[0.025] px-4 py-3">
            <h2 className="text-xs font-semibold text-white">
              {tool.slug === 'character-counter'
                ? 'Character breakdown'
                : tool.slug === 'line-counter'
                  ? 'Line breakdown'
                  : 'Detailed statistics'}
            </h2>
          </div>

          <div className="divide-y divide-slate-400/10 px-4 py-1 text-sm">
            {tool.slug === 'line-counter' ? (
              <>
                <MetricRow label="Total lines" value={metrics.lines.toLocaleString()} />
                <MetricRow label="Non-empty lines" value={metrics.nonEmptyLines.toLocaleString()} />
                <MetricRow label="Blank lines" value={metrics.blankLines.toLocaleString()} />
                <MetricRow label="Longest line" value={`${metrics.longestLineLength.toLocaleString()} chars`} />
                <MetricRow
                  label="Shortest non-empty line"
                  value={`${metrics.shortestNonEmptyLineLength.toLocaleString()} chars`}
                />
                <MetricRow label="Average line length" value={`${metrics.avgLineLength.toFixed(1)} chars`} />
                <MetricRow label="Total words" value={metrics.words.toLocaleString()} />
                <MetricRow label="UTF-8 size" value={`${metrics.utf8Bytes.toLocaleString()} bytes`} />
              </>
            ) : (
              <>
                <MetricRow label="Unique words" value={metrics.uniqueWords.toLocaleString()} />
                <MetricRow label="Sentences" value={metrics.sentences.toLocaleString()} />
                <MetricRow label="Letters" value={metrics.letters.toLocaleString()} />
                <MetricRow label="Digits" value={metrics.digits.toLocaleString()} />
                <MetricRow label="Spaces & breaks" value={metrics.spaces.toLocaleString()} />
                <MetricRow label="Punctuation & symbols" value={metrics.punctuation.toLocaleString()} />
                <MetricRow label="UTF-8 bytes" value={metrics.utf8Bytes.toLocaleString()} />
                <MetricRow label="Avg. word length" value={`${metrics.avgWordLength.toFixed(1)} chars`} />
                <MetricRow label="Avg. words / sentence" value={metrics.avgWordsPerSentence.toFixed(1)} />
                <MetricRow label="Speaking time" value={formatReadingTime(metrics.speakingTimeMinutes)} />
              </>
            )}
          </div>

          {tool.slug === 'character-counter' && (
            <div className="border-t border-slate-400/15 px-4 py-4 space-y-3.5">
              <h3 className="text-xs font-semibold text-white">Common length benchmarks</h3>
              {CHARACTER_BENCHMARKS.map((item) => {
                const ratio = Math.min(100, Math.round((metrics.characters / item.limit) * 100));
                const over = metrics.characters > item.limit;
                return (
                  <div key={item.label}>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-400">{item.label}</span>
                      <span className={`tabular-nums font-medium ${over ? 'text-rose-400' : 'text-slate-200'}`}>
                        {metrics.characters} / {item.limit}
                      </span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                      <div
                        className={`h-full transition-all duration-200 ${
                          over ? 'bg-rose-500' : 'bg-gradient-to-r from-violet-500 to-cyan-400'
                        }`}
                        style={{ width: `${ratio}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {tool.slug === 'word-counter' && (
            <div className="border-t border-slate-400/15 px-4 py-4">
              <h3 className="text-xs font-semibold text-white">Top recurring words</h3>
              {metrics.topWords.length === 0 ? (
                <p className="mt-2 text-xs text-slate-400">Type or paste text to see word frequency.</p>
              ) : (
                <ul className="mt-3 space-y-2.5">
                  {metrics.topWords.map((entry) => (
                    <li key={entry.word} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="truncate font-medium text-slate-200 max-w-[140px]">{entry.word}</span>
                        <span className="tabular-nums text-slate-400">
                          {entry.count} · {entry.percentage.toFixed(1)}%
                        </span>
                      </div>
                      <div className="h-1 w-full overflow-hidden rounded-full bg-slate-800/80">
                        <div
                          className="h-full bg-gradient-to-r from-violet-500 to-cyan-400"
                          style={{ width: `${Math.min(100, entry.percentage * 4)}%` }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function MetricRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-2.5">
      <span className="text-slate-400">{label}</span>
      <span className="font-medium text-slate-100 tabular-nums">{value}</span>
    </div>
  );
}
