import React, { useMemo, useState } from 'react';
import { ArrowLeftRight, Check, Copy, Download, RotateCcw, Trash2 } from 'lucide-react';
import type { ToolDefinition } from '../../types/tools';
import {
  computeTextMetrics,
  downloadTextFile,
  htmlEntityTransform,
  removeBlankLines,
  removeDuplicateLines,
  removeExtraSpaces,
  toSentenceCase,
  toTitleCase,
  urlTransform,
} from '../../lib/textEngine';
import { useClipboard } from '../../hooks/useClipboard';
import { StatsStrip } from '../StatsStrip';

interface TransformWorkspaceProps {
  tool: ToolDefinition;
}

export function TransformWorkspace({ tool }: TransformWorkspaceProps) {
  const [input, setInput] = useState(tool.sampleInput);
  const [useMono, setUseMono] = useState(
    tool.slug === 'url-encoder-decoder' ||
      tool.slug === 'html-entity-encoder-decoder' ||
      tool.slug === 'remove-duplicate-lines'
  );
  const { copiedKey, copy } = useClipboard();

  const [trimLines, setTrimLines] = useState(true);
  const [collapseSpaces, setCollapseSpaces] = useState(true);
  const [collapseBlankLines, setCollapseBlankLines] = useState(true);
  const [convertTabs, setConvertTabs] = useState(true);

  const [caseSensitive, setCaseSensitive] = useState(false);
  const [trimBeforeCompare, setTrimBeforeCompare] = useState(true);
  const [ignoreBlankLines, setIgnoreBlankLines] = useState(true);
  const [sortOutput, setSortOutput] = useState(false);

  const [whitespaceIsBlank, setWhitespaceIsBlank] = useState(true);
  const [keepSingleBlank, setKeepSingleBlank] = useState(false);
  const [trimEdges, setTrimEdges] = useState(true);

  const [smartMinorWords, setSmartMinorWords] = useState(true);
  const [preserveAcronymsTitle, setPreserveAcronymsTitle] = useState(true);

  const [preserveAcronymsSentence, setPreserveAcronymsSentence] = useState(true);
  const [capitalizePronounI, setCapitalizePronounI] = useState(true);

  const [urlMode, setUrlMode] = useState<'encode' | 'decode'>('encode');
  const [urlScope, setUrlScope] = useState<'component' | 'full-uri'>('component');

  const [htmlMode, setHtmlMode] = useState<'encode' | 'decode'>('encode');
  const [htmlEncodeMode, setHtmlEncodeMode] = useState<'basic' | 'all-non-ascii' | 'numeric'>('basic');

  const computed = useMemo(() => {
    let output = '';
    let note = '';
    let error: string | null = null;

    switch (tool.slug) {
      case 'remove-extra-spaces': {
        output = removeExtraSpaces(input, { trimLines, collapseSpaces, collapseBlankLines, convertTabs });
        const saved = Math.max(0, input.length - output.length);
        note = `${saved.toLocaleString()} extra ${saved === 1 ? 'character' : 'characters'} removed`;
        break;
      }
      case 'remove-duplicate-lines': {
        const res = removeDuplicateLines(input, {
          caseSensitive,
          trimBeforeCompare,
          ignoreBlankLines,
          sortOutput,
        });
        output = res.output;
        note = `${res.removedCount.toLocaleString()} duplicate ${res.removedCount === 1 ? 'line' : 'lines'} removed · ${res.uniqueCount.toLocaleString()} kept`;
        break;
      }
      case 'remove-blank-lines': {
        const res = removeBlankLines(input, { whitespaceIsBlank, keepSingleBlank, trimEdges });
        output = res.output;
        note = `${res.removedCount.toLocaleString()} blank ${res.removedCount === 1 ? 'line' : 'lines'} removed`;
        break;
      }
      case 'uppercase-converter': {
        output = input.toUpperCase();
        note = 'Converted to uppercase';
        break;
      }
      case 'lowercase-converter': {
        output = input.toLowerCase();
        note = 'Converted to lowercase';
        break;
      }
      case 'title-case-converter': {
        output = toTitleCase(input, { smartMinorWords, preserveAcronyms: preserveAcronymsTitle });
        note = smartMinorWords ? 'Smart title case applied' : 'Every word capitalized';
        break;
      }
      case 'sentence-case-converter': {
        output = toSentenceCase(input, {
          preserveAcronyms: preserveAcronymsSentence,
          capitalizePronounI,
        });
        note = 'Sentence case applied';
        break;
      }
      case 'url-encoder-decoder': {
        const res = urlTransform(input, urlMode, urlScope);
        output = res.output;
        error = res.error;
        note =
          urlMode === 'encode'
            ? `Encoded (${urlScope === 'component' ? 'Component' : 'Full URI'})`
            : `Decoded (${urlScope === 'component' ? 'Component' : 'Full URI'})`;
        break;
      }
      case 'html-entity-encoder-decoder': {
        output = htmlEntityTransform(input, htmlMode, htmlEncodeMode);
        note =
          htmlMode === 'encode'
            ? `Encoded (${htmlEncodeMode === 'basic' ? 'Reserved HTML' : htmlEncodeMode === 'all-non-ascii' ? 'HTML + Non-ASCII' : 'Numeric'})`
            : 'Decoded HTML entities';
        break;
      }
      default:
        output = input;
    }

    return { output, note, error };
  }, [
    tool.slug,
    input,
    trimLines,
    collapseSpaces,
    collapseBlankLines,
    convertTabs,
    caseSensitive,
    trimBeforeCompare,
    ignoreBlankLines,
    sortOutput,
    whitespaceIsBlank,
    keepSingleBlank,
    trimEdges,
    smartMinorWords,
    preserveAcronymsTitle,
    preserveAcronymsSentence,
    capitalizePronounI,
    urlMode,
    urlScope,
    htmlMode,
    htmlEncodeMode,
  ]);

  const inputMetrics = useMemo(() => computeTextMetrics(input), [input]);
  const outputMetrics = useMemo(() => computeTextMetrics(computed.output), [computed.output]);

  const handleSwap = () => {
    if (!computed.output && !computed.error) return;
    setInput(computed.output);
    if (tool.slug === 'url-encoder-decoder') {
      setUrlMode((prev) => (prev === 'encode' ? 'decode' : 'encode'));
    } else if (tool.slug === 'html-entity-encoder-decoder') {
      setHtmlMode((prev) => (prev === 'encode' ? 'decode' : 'encode'));
    }
  };

  const handleReset = () => {
    setInput(tool.sampleInput);
    setTrimLines(true);
    setCollapseSpaces(true);
    setCollapseBlankLines(true);
    setConvertTabs(true);
    setCaseSensitive(false);
    setTrimBeforeCompare(true);
    setIgnoreBlankLines(true);
    setSortOutput(false);
    setWhitespaceIsBlank(true);
    setKeepSingleBlank(false);
    setTrimEdges(true);
    setSmartMinorWords(true);
    setPreserveAcronymsTitle(true);
    setPreserveAcronymsSentence(true);
    setCapitalizePronounI(true);
    setUrlMode('encode');
    setUrlScope('component');
    setHtmlMode('encode');
    setHtmlEncodeMode('basic');
  };

  const hasOptionsBar = tool.slug !== 'uppercase-converter' && tool.slug !== 'lowercase-converter';

  return (
    <div className="space-y-6">
      <StatsStrip metrics={outputMetrics} compact />

      {hasOptionsBar && (
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 rounded-2xl glass-surface-subtle px-4 py-3 text-sm">
          {tool.slug === 'remove-extra-spaces' && (
            <>
              <ToggleCheckbox checked={collapseSpaces} onChange={setCollapseSpaces} label="Collapse multiple spaces" />
              <ToggleCheckbox checked={trimLines} onChange={setTrimLines} label="Trim line edges" />
              <ToggleCheckbox checked={convertTabs} onChange={setConvertTabs} label="Convert tabs to spaces" />
              <ToggleCheckbox checked={collapseBlankLines} onChange={setCollapseBlankLines} label="Collapse extra blank lines" />
            </>
          )}

          {tool.slug === 'remove-duplicate-lines' && (
            <>
              <ToggleCheckbox checked={caseSensitive} onChange={setCaseSensitive} label="Case-sensitive match" />
              <ToggleCheckbox checked={trimBeforeCompare} onChange={setTrimBeforeCompare} label="Trim lines before comparing" />
              <ToggleCheckbox checked={ignoreBlankLines} onChange={setIgnoreBlankLines} label="Keep blank lines" />
              <ToggleCheckbox checked={sortOutput} onChange={setSortOutput} label="Sort alphabetically" />
            </>
          )}

          {tool.slug === 'remove-blank-lines' && (
            <>
              <ToggleCheckbox checked={whitespaceIsBlank} onChange={setWhitespaceIsBlank} label="Treat whitespace-only lines as blank" />
              <ToggleCheckbox checked={keepSingleBlank} onChange={setKeepSingleBlank} label="Keep single blank line between paragraphs" />
              <ToggleCheckbox checked={trimEdges} onChange={setTrimEdges} label="Trim start and end" />
            </>
          )}

          {tool.slug === 'title-case-converter' && (
            <>
              <ToggleCheckbox checked={smartMinorWords} onChange={setSmartMinorWords} label="Keep short words lowercase (and, of, the)" />
              <ToggleCheckbox checked={preserveAcronymsTitle} onChange={setPreserveAcronymsTitle} label="Preserve uppercase acronyms" />
            </>
          )}

          {tool.slug === 'sentence-case-converter' && (
            <>
              <ToggleCheckbox checked={preserveAcronymsSentence} onChange={setPreserveAcronymsSentence} label="Preserve uppercase acronyms" />
              <ToggleCheckbox checked={capitalizePronounI} onChange={setCapitalizePronounI} label='Capitalize standalone "I"' />
            </>
          )}

          {tool.slug === 'url-encoder-decoder' && (
            <div className="flex flex-wrap items-center gap-4">
              <SegmentedGroup
                value={urlMode}
                onChange={setUrlMode}
                options={[
                  { value: 'encode', label: 'Encode' },
                  { value: 'decode', label: 'Decode' },
                ]}
              />
              <SegmentedGroup
                value={urlScope}
                onChange={setUrlScope}
                options={[
                  { value: 'component', label: 'Component' },
                  { value: 'full-uri', label: 'Full URI' },
                ]}
              />
            </div>
          )}

          {tool.slug === 'html-entity-encoder-decoder' && (
            <div className="flex flex-wrap items-center gap-4">
              <SegmentedGroup
                value={htmlMode}
                onChange={setHtmlMode}
                options={[
                  { value: 'encode', label: 'Encode' },
                  { value: 'decode', label: 'Decode' },
                ]}
              />
              {htmlMode === 'encode' && (
                <SegmentedGroup
                  value={htmlEncodeMode}
                  onChange={setHtmlEncodeMode}
                  options={[
                    { value: 'basic', label: 'Reserved HTML' },
                    { value: 'all-non-ascii', label: 'HTML + Non-ASCII' },
                    { value: 'numeric', label: 'Numeric' },
                  ]}
                />
              )}
            </div>
          )}
        </div>
      )}

      {/* Dual editor workspace */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {/* Input */}
        <div className="flex flex-col rounded-2xl glass-panel overflow-hidden transition-shadow focus-within:shadow-[0_0_28px_-8px_rgba(124,58,237,0.45)] focus-within:border-violet-400/45">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-400/15 bg-white/[0.025] px-4 py-3">
            <label htmlFor="transform-input" className="text-xs font-semibold text-white">
              Input
            </label>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setUseMono((prev) => !prev)}
                className="rounded-lg border border-slate-400/20 bg-white/[0.04] px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:bg-white/[0.08] transition-colors whitespace-nowrap shrink-0"
              >
                {useMono ? 'Sans font' : 'Mono font'}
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
                onClick={() => setInput('')}
                disabled={!input}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-400/20 bg-white/[0.04] px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:border-rose-400/40 hover:text-rose-200 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Clear</span>
              </button>
            </div>
          </div>

          <textarea
            id="transform-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Paste or type your text here..."
            spellCheck={tool.slug !== 'url-encoder-decoder' && tool.slug !== 'html-entity-encoder-decoder'}
            className={`min-h-[320px] w-full flex-1 resize-y bg-[#060913]/80 p-4 text-[15px] leading-relaxed text-slate-100 placeholder:text-slate-500 focus:outline-none ${
              useMono ? 'font-mono-editor text-sm' : 'font-sans'
            }`}
          />

          <div className="border-t border-slate-400/15 bg-white/[0.025] px-4 py-2.5 text-xs text-slate-400 tabular-nums">
            <span className="text-slate-200">{inputMetrics.words.toLocaleString()}</span> words ·{' '}
            <span className="text-slate-200">{inputMetrics.characters.toLocaleString()}</span> chars ·{' '}
            <span className="text-slate-200">{inputMetrics.lines.toLocaleString()}</span> lines
          </div>
        </div>

        {/* Output */}
        <div className="flex flex-col rounded-2xl glass-panel overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-400/15 bg-white/[0.025] px-4 py-3">
            <label htmlFor="transform-output" className="text-xs font-semibold text-cyan-200">
              Output
            </label>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleSwap}
                disabled={!computed.output || Boolean(computed.error)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-400/20 bg-white/[0.04] px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:border-cyan-400/40 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0"
              >
                <ArrowLeftRight className="h-3.5 w-3.5" />
                <span>Use as input</span>
              </button>
              <button
                type="button"
                onClick={() => copy(computed.output, 'output')}
                disabled={!computed.output || Boolean(computed.error)}
                className="cta-shimmer inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-medium text-white disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap shrink-0"
              >
                {copiedKey === 'output' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copiedKey === 'output' ? 'Copied' : 'Copy'}</span>
              </button>
              <button
                type="button"
                onClick={() => downloadTextFile(`${tool.filePrefix}.txt`, computed.output)}
                disabled={!computed.output || Boolean(computed.error)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-400/20 bg-white/[0.04] px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:border-cyan-400/40 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download</span>
              </button>
            </div>
          </div>

          {computed.error ? (
            <div className="min-h-[320px] flex-1 p-5 bg-rose-950/30 text-sm text-rose-200">
              <p className="font-semibold text-rose-100">Unable to decode input</p>
              <p className="mt-1.5 text-rose-300">{computed.error}</p>
            </div>
          ) : (
            <textarea
              id="transform-output"
              value={computed.output}
              readOnly
              placeholder="Processed output will appear here automatically..."
              className={`min-h-[320px] w-full flex-1 resize-y bg-[#050811]/90 p-4 text-[15px] leading-relaxed text-cyan-50 placeholder:text-slate-500 focus:outline-none ${
                useMono ? 'font-mono-editor text-sm' : 'font-sans'
              }`}
            />
          )}

          <div className="flex items-center justify-between gap-2 border-t border-slate-400/15 bg-white/[0.025] px-4 py-2.5 text-xs text-slate-400 tabular-nums">
            <span className={computed.error ? 'text-rose-300' : 'text-cyan-300/90'}>
              {computed.error ? 'Check input syntax' : computed.note}
            </span>
            <span>
              {outputMetrics.words.toLocaleString()} words · {outputMetrics.characters.toLocaleString()} chars
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function ToggleCheckbox({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
}) {
  return (
    <label className="inline-flex cursor-pointer items-center gap-2 select-none text-slate-300 hover:text-white transition-colors">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="h-4 w-4 rounded border-slate-500 bg-slate-900 accent-cyan-400"
      />
      <span className="text-xs font-medium">{label}</span>
    </label>
  );
}

function SegmentedGroup<T extends string>({
  value,
  onChange,
  options,
}: {
  value: T;
  onChange: (val: T) => void;
  options: Array<{ value: T; label: string }>;
}) {
  return (
    <div className="inline-flex items-center rounded-xl border border-slate-400/20 bg-[#060913]/80 p-0.5">
      {options.map((opt) => (
        <button
          key={opt.value}
          type="button"
          onClick={() => onChange(opt.value)}
          className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all whitespace-nowrap shrink-0 ${
            value === opt.value
              ? 'bg-gradient-to-r from-violet-600 to-cyan-600 text-white shadow-[0_0_16px_-6px_rgba(34,211,238,0.65)]'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
