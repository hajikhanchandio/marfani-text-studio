import type {
  DiffLine,
  DiffToken,
  ParagraphComparisonRow,
  TextMetrics,
  UnicodeCharInfo,
} from '../types/tools';

const utf8Encoder = new TextEncoder();

export function computeTextMetrics(text: string): TextMetrics {
  const safeText = text ?? '';
  const codePoints = Array.from(safeText);
  const characters = codePoints.length;
  const utf8Bytes = utf8Encoder.encode(safeText).length;

  let charactersNoSpaces = 0;
  let letters = 0;
  let digits = 0;
  let spaces = 0;
  let punctuation = 0;

  for (const ch of codePoints) {
    if (/\s/u.test(ch)) {
      spaces += 1;
    } else {
      charactersNoSpaces += 1;
      if (/\p{L}/u.test(ch)) {
        letters += 1;
      } else if (/\p{N}/u.test(ch)) {
        digits += 1;
      } else if (/\p{P}|\p{S}/u.test(ch)) {
        punctuation += 1;
      }
    }
  }

  const normalizedLines = safeText === '' ? [] : safeText.replace(/\r\n/g, '\n').replace(/\r/g, '\n').split('\n');
  const lines = normalizedLines.length;
  const nonEmptyLinesList = normalizedLines.filter((line) => line.trim().length > 0);
  const nonEmptyLines = nonEmptyLinesList.length;
  const blankLines = lines - nonEmptyLines;

  let longestLineLength = 0;
  let shortestNonEmptyLineLength = nonEmptyLines > 0 ? Infinity : 0;
  let totalNonEmptyChars = 0;

  for (const line of normalizedLines) {
    const len = Array.from(line).length;
    if (len > longestLineLength) longestLineLength = len;
    if (line.trim().length > 0) {
      if (len < shortestNonEmptyLineLength) shortestNonEmptyLineLength = len;
      totalNonEmptyChars += len;
    }
  }
  const avgLineLength = nonEmptyLines > 0 ? totalNonEmptyChars / nonEmptyLines : 0;

  const trimmed = safeText.trim();
  const paragraphs =
    trimmed === ''
      ? 0
      : trimmed
          .replace(/\r\n/g, '\n')
          .replace(/\r/g, '\n')
          .split(/\n\s*\n+/)
          .filter((p) => p.trim().length > 0).length;

  const wordMatches = trimmed === '' ? [] : trimmed.match(/[\p{L}\p{N}]+(?:['’\-][\p{L}\p{N}]+)*/gu) ?? [];
  const words = wordMatches.length;

  const freqMap = new Map<string, number>();
  let totalWordChars = 0;
  for (const rawWord of wordMatches) {
    totalWordChars += Array.from(rawWord).length;
    const lower = rawWord.toLowerCase();
    freqMap.set(lower, (freqMap.get(lower) ?? 0) + 1);
  }
  const uniqueWords = freqMap.size;

  const topWords = Array.from(freqMap.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 8)
    .map(([word, count]) => ({
      word,
      count,
      percentage: words > 0 ? (count / words) * 100 : 0,
    }));

  const sentenceMatches =
    trimmed === ''
      ? []
      : trimmed
          .replace(/\r\n/g, '\n')
          .split(/(?<=[.!?])\s+|\n{2,}/)
          .map((s) => s.trim())
          .filter((s) => /[\p{L}\p{N}]/u.test(s));
  const sentences = trimmed === '' ? 0 : Math.max(sentenceMatches.length, words > 0 ? 1 : 0);

  return {
    words,
    uniqueWords,
    characters,
    charactersNoSpaces,
    letters,
    digits,
    spaces,
    punctuation,
    lines,
    nonEmptyLines,
    blankLines,
    paragraphs,
    sentences,
    utf8Bytes,
    readingTimeMinutes: words / 225,
    speakingTimeMinutes: words / 150,
    avgWordLength: words > 0 ? totalWordChars / words : 0,
    avgWordsPerSentence: sentences > 0 ? words / sentences : 0,
    longestLineLength,
    shortestNonEmptyLineLength,
    avgLineLength,
    topWords,
  };
}

export function formatReadingTime(minutes: number): string {
  if (minutes <= 0) return '0 sec';
  const totalSeconds = Math.max(1, Math.round(minutes * 60));
  if (totalSeconds < 60) return `${totalSeconds} sec`;
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  if (secs === 0 || mins >= 10) return `${mins} min`;
  return `${mins} min ${secs} sec`;
}

export function removeExtraSpaces(
  text: string,
  options: { trimLines: boolean; collapseSpaces: boolean; collapseBlankLines: boolean; convertTabs: boolean }
): string {
  let result = text.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  if (options.convertTabs) {
    result = result.replace(/\t/g, ' ');
  }
  const lines = result.split('\n').map((line) => {
    let next = line;
    if (options.collapseSpaces) {
      next = next.replace(/[ \u00A0]{2,}/g, ' ');
    }
    if (options.trimLines) {
      next = next.trim();
    }
    return next;
  });
  result = lines.join('\n');
  if (options.collapseBlankLines) {
    result = result.replace(/\n{3,}/g, '\n\n');
  }
  return options.trimLines ? result.trim() : result;
}

export function removeDuplicateLines(
  text: string,
  options: { caseSensitive: boolean; trimBeforeCompare: boolean; ignoreBlankLines: boolean; sortOutput: boolean }
): { output: string; removedCount: number; originalCount: number; uniqueCount: number } {
  if (text === '') {
    return { output: '', removedCount: 0, originalCount: 0, uniqueCount: 0 };
  }
  const lines = text.replace(/\r\n/g, '\n').replace(/\r/g, '\n').split('\n');
  const seen = new Set<string>();
  const kept: string[] = [];
  let removedCount = 0;

  for (const line of lines) {
    const isBlank = line.trim() === '';
    if (isBlank && options.ignoreBlankLines) {
      kept.push(line);
      continue;
    }
    let key = options.trimBeforeCompare ? line.trim() : line;
    if (!options.caseSensitive) {
      key = key.toLowerCase();
    }
    if (seen.has(key)) {
      removedCount += 1;
    } else {
      seen.add(key);
      kept.push(options.trimBeforeCompare ? line.trim() : line);
    }
  }

  const finalLines = options.sortOutput
    ? [...kept].sort((a, b) => a.localeCompare(b, undefined, { sensitivity: options.caseSensitive ? 'variant' : 'base' }))
    : kept;

  return {
    output: finalLines.join('\n'),
    removedCount,
    originalCount: lines.length,
    uniqueCount: finalLines.length,
  };
}

export function removeBlankLines(
  text: string,
  options: { whitespaceIsBlank: boolean; keepSingleBlank: boolean; trimEdges: boolean }
): { output: string; removedCount: number } {
  if (text === '') return { output: '', removedCount: 0 };
  const lines = text.replace(/\r\n/g, '\n').replace(/\r/g, '\n').split('\n');
  const result: string[] = [];
  let removedCount = 0;
  let lastWasBlank = false;

  for (const line of lines) {
    const isBlank = options.whitespaceIsBlank ? line.trim() === '' : line === '';
    if (isBlank) {
      if (options.keepSingleBlank && !lastWasBlank && result.length > 0) {
        result.push('');
        lastWasBlank = true;
      } else {
        removedCount += 1;
      }
    } else {
      result.push(line);
      lastWasBlank = false;
    }
  }

  while (options.keepSingleBlank && result.length > 0 && result[result.length - 1] === '') {
    result.pop();
    removedCount += 1;
  }

  const output = result.join('\n');
  return { output: options.trimEdges ? output.trim() : output, removedCount };
}

const MINOR_WORDS = new Set([
  'a', 'an', 'and', 'as', 'at', 'but', 'by', 'for', 'from', 'if', 'in', 'into',
  'nor', 'of', 'on', 'onto', 'or', 'over', 'per', 'so', 'the', 'to', 'up', 'via', 'with', 'yet',
]);

export function toTitleCase(
  text: string,
  options: { smartMinorWords: boolean; preserveAcronyms: boolean }
): string {
  if (!text) return '';
  return text
    .split('\n')
    .map((line) => {
      const tokens = line.split(/(\s+)/);
      const wordIndices: number[] = [];
      tokens.forEach((tok, idx) => {
        if (tok.trim() !== '') wordIndices.push(idx);
      });
      if (wordIndices.length === 0) return line;
      const firstWordIdx = wordIndices[0];
      const lastWordIdx = wordIndices[wordIndices.length - 1];

      return tokens
        .map((token, idx) => {
          if (token.trim() === '') return token;
          const prevNonSpace =
            wordIndices.indexOf(idx) > 0 ? tokens[wordIndices[wordIndices.indexOf(idx) - 1]] : '';
          const afterPunct = /[:.!?—–-]$/.test(prevNonSpace);
          const isFirstOrLast = idx === firstWordIdx || idx === lastWordIdx;

          return token.replace(/[\p{L}\p{N}]+(?:['’][\p{L}]+)?/gu, (word) => {
            if (options.preserveAcronyms && word.length >= 2 && word === word.toUpperCase() && /[\p{L}]/u.test(word)) {
              return word;
            }
            const lower = word.toLowerCase();
            if (options.smartMinorWords && !isFirstOrLast && !afterPunct && MINOR_WORDS.has(lower)) {
              return lower;
            }
            return lower.charAt(0).toUpperCase() + lower.slice(1);
          });
        })
        .join('');
    })
    .join('\n');
}

const COMMON_ACRONYMS = new Set([
  'PDF', 'FAQ', 'FAQS', 'HTML', 'CSS', 'URL', 'URI', 'HTTP', 'HTTPS', 'UTF', 'ASCII',
  'CSV', 'JSON', 'XML', 'SQL', 'SMS', 'SEO', 'USA', 'UK', 'EU', 'VAT',
  'CEO', 'CTO', 'CFO', 'CMS', 'CRM', 'ERP',
]);

export function toSentenceCase(text: string, options: { preserveAcronyms: boolean; capitalizePronounI: boolean }): string {
  if (!text) return '';

  const letters = text.match(/[\p{L}]/gu) ?? [];
  const upperLetters = letters.filter((ch) => ch === ch.toUpperCase() && ch !== ch.toLowerCase()).length;
  const isMostlyUppercase = letters.length > 0 && upperLetters / letters.length > 0.75;

  let result = options.preserveAcronyms
    ? text.replace(/[\p{L}]+/gu, (word) => {
        const isAllCaps = word.length >= 2 && word === word.toUpperCase() && /[\p{L}]/u.test(word);
        if (isMostlyUppercase) {
          return COMMON_ACRONYMS.has(word.toUpperCase()) ? word.toUpperCase() : word.toLowerCase();
        }
        if (isAllCaps) return word;
        return word.toLowerCase();
      })
    : text.toLowerCase();

  result = result.replace(/(^\s*["'“‘(\[]*|\n\s*["'“‘(\[]*|[.!?]\s+["'“‘(\[]*)([\p{L}])/gu, (_match, prefix: string, letter: string) => {
    return prefix + letter.toUpperCase();
  });

  if (options.capitalizePronounI) {
    result = result.replace(/\b(i)(?=['’]|\s|[.,!?;:)\]]|$)/g, 'I');
  }
  return result;
}

export function urlTransform(
  text: string,
  mode: 'encode' | 'decode',
  scope: 'component' | 'full-uri'
): { output: string; error: string | null } {
  if (text === '') return { output: '', error: null };
  try {
    if (mode === 'encode') {
      return {
        output: scope === 'component' ? encodeURIComponent(text) : encodeURI(text),
        error: null,
      };
    }
    const normalized = scope === 'component' ? text.replace(/\+/g, '%20') : text;
    return {
      output: scope === 'component' ? decodeURIComponent(normalized) : decodeURI(text),
      error: null,
    };
  } catch {
    return {
      output: '',
      error: 'Input contains a malformed percent-encoded sequence. Check characters following "%" and try again.',
    };
  }
}

const HTML_ESCAPE_MAP: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

const NAMED_ENTITIES: Record<string, string> = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: '\u00A0',
  copy: '©',
  reg: '®',
  trade: '™',
  ndash: '–',
  mdash: '—',
  hellip: '…',
  lsquo: '‘',
  rsquo: '’',
  ldquo: '“',
  rdquo: '”',
  bull: '•',
  middot: '·',
  euro: '€',
  pound: '£',
  yen: '¥',
  cent: '¢',
  deg: '°',
  plusmn: '±',
  times: '×',
  divide: '÷',
  laquo: '«',
  raquo: '»',
  sect: '§',
  para: '¶',
  larr: '←',
  rarr: '→',
  uarr: '↑',
  darr: '↓',
};

export function htmlEntityTransform(
  text: string,
  mode: 'encode' | 'decode',
  encodeMode: 'basic' | 'all-non-ascii' | 'numeric'
): string {
  if (text === '') return '';
  if (mode === 'encode') {
    if (encodeMode === 'basic') {
      return text.replace(/[&<>"']/g, (ch) => HTML_ESCAPE_MAP[ch] ?? ch);
    }
    if (encodeMode === 'all-non-ascii') {
      return Array.from(text)
        .map((ch) => {
          if (HTML_ESCAPE_MAP[ch]) return HTML_ESCAPE_MAP[ch];
          const cp = ch.codePointAt(0) ?? 0;
          if (cp > 127) return `&#${cp};`;
          return ch;
        })
        .join('');
    }
    return Array.from(text)
      .map((ch) => {
        const cp = ch.codePointAt(0) ?? 0;
        if (ch === '&' || ch === '<' || ch === '>' || ch === '"' || ch === "'" || cp > 127 || cp < 32) {
          return `&#${cp};`;
        }
        return ch;
      })
      .join('');
  }

  return text
    .replace(/&#x([0-9a-fA-F]+);/g, (match, hex: string) => {
      const code = parseInt(hex, 16);
      if (Number.isNaN(code) || code < 0 || code > 0x10ffff) return match;
      return String.fromCodePoint(code);
    })
    .replace(/&#([0-9]+);/g, (match, dec: string) => {
      const code = parseInt(dec, 10);
      if (Number.isNaN(code) || code < 0 || code > 0x10ffff) return match;
      return String.fromCodePoint(code);
    })
    .replace(/&([a-zA-Z]+);/g, (match, name: string) => {
      return Object.prototype.hasOwnProperty.call(NAMED_ENTITIES, name)
        ? NAMED_ENTITIES[name]
        : match;
    });
}

function classifyUnicodeCategory(ch: string, cp: number): { label: string; isControl: boolean; isWhitespace: boolean } {
  if (cp === 0x0a) return { label: 'Line Feed (Control)', isControl: true, isWhitespace: true };
  if (cp === 0x0d) return { label: 'Carriage Return (Control)', isControl: true, isWhitespace: true };
  if (cp === 0x09) return { label: 'Horizontal Tab (Control)', isControl: true, isWhitespace: true };
  if (cp === 0x00a0) return { label: 'Non-Breaking Space', isControl: true, isWhitespace: true };
  if (cp === 0x200b || cp === 0x200c || cp === 0x200d || cp === 0xfeff) {
    return { label: 'Invisible Format Char', isControl: true, isWhitespace: false };
  }
  if (cp === 0x20) return { label: 'ASCII Space', isControl: false, isWhitespace: true };
  if (/\p{Cc}/u.test(ch)) return { label: 'Control Character', isControl: true, isWhitespace: false };
  if (/\p{Cf}/u.test(ch)) return { label: 'Format Character', isControl: true, isWhitespace: false };
  if (/\s/u.test(ch)) return { label: 'Whitespace', isControl: false, isWhitespace: true };
  if (/\p{Lu}/u.test(ch)) return { label: 'Uppercase Letter', isControl: false, isWhitespace: false };
  if (/\p{Ll}/u.test(ch)) return { label: 'Lowercase Letter', isControl: false, isWhitespace: false };
  if (/\p{L}/u.test(ch)) return { label: 'Letter', isControl: false, isWhitespace: false };
  if (/\p{N}/u.test(ch)) return { label: 'Number', isControl: false, isWhitespace: false };
  if (/\p{P}/u.test(ch)) return { label: 'Punctuation', isControl: false, isWhitespace: false };
  if (/\p{Emoji_Presentation}/u.test(ch)) return { label: 'Emoji Symbol', isControl: false, isWhitespace: false };
  if (/\p{S}/u.test(ch)) return { label: 'Symbol', isControl: false, isWhitespace: false };
  if (/\p{M}/u.test(ch)) return { label: 'Combining Mark', isControl: false, isWhitespace: false };
  return { label: 'Other', isControl: false, isWhitespace: false };
}

function getDisplayLabel(ch: string, cp: number): string {
  if (cp === 0x20) return 'SPACE';
  if (cp === 0x0a) return 'LF (\\n)';
  if (cp === 0x0d) return 'CR (\\r)';
  if (cp === 0x09) return 'TAB (\\t)';
  if (cp === 0x00a0) return 'NBSP';
  if (cp === 0x200b) return 'ZWSP';
  if (cp === 0x200c) return 'ZWNJ';
  if (cp === 0x200d) return 'ZWJ';
  if (cp === 0xfeff) return 'BOM';
  if (cp < 0x20 || cp === 0x7f) return `CTRL ${cp}`;
  return ch;
}

export function inspectUnicode(text: string, limit = 500): {
  items: UnicodeCharInfo[];
  truncated: boolean;
  totalCodePoints: number;
  utf8Bytes: number;
  utf16Units: number;
  nonAsciiCount: number;
  invisibleOrControlCount: number;
} {
  const codePoints = Array.from(text);
  const totalCodePoints = codePoints.length;
  const utf8Bytes = utf8Encoder.encode(text).length;
  const utf16Units = text.length;

  let nonAsciiCount = 0;
  let invisibleOrControlCount = 0;

  const items: UnicodeCharInfo[] = [];

  for (let i = 0; i < codePoints.length; i++) {
    const ch = codePoints[i];
    const cp = ch.codePointAt(0) ?? 0;
    const isAscii = cp <= 0x7f;
    const meta = classifyUnicodeCategory(ch, cp);

    if (!isAscii) nonAsciiCount += 1;
    if (meta.isControl) invisibleOrControlCount += 1;

    if (i < limit) {
      const encoded = utf8Encoder.encode(ch);
      const utf8Hex = Array.from(encoded)
        .map((b) => b.toString(16).toUpperCase().padStart(2, '0'))
        .join(' ');
      const utf16UnitsForChar: string[] = [];
      for (let j = 0; j < ch.length; j++) {
        utf16UnitsForChar.push(ch.charCodeAt(j).toString(16).toUpperCase().padStart(4, '0'));
      }
      const hex = cp.toString(16).toUpperCase().padStart(4, '0');
      const jsEscape =
        cp > 0xffff
          ? `\\u{${cp.toString(16).toUpperCase()}}`
          : `\\u${cp.toString(16).toUpperCase().padStart(4, '0')}`;

      items.push({
        index: i,
        char: ch,
        displayLabel: getDisplayLabel(ch, cp),
        codePointHex: `U+${hex}`,
        codePointDec: cp,
        utf8Hex,
        utf8ByteLength: encoded.length,
        utf16Hex: utf16UnitsForChar.join(' '),
        htmlEntity: `&#${cp};`,
        jsEscape,
        categoryLabel: meta.label,
        isAscii,
        isWhitespace: meta.isWhitespace,
        isControlOrInvisible: meta.isControl,
      });
    }
  }

  return {
    items,
    truncated: totalCodePoints > limit,
    totalCodePoints,
    utf8Bytes,
    utf16Units,
    nonAsciiCount,
    invisibleOrControlCount,
  };
}

function lcsDiff<T>(a: T[], b: T[], equals: (x: T, y: T) => boolean): Array<{ type: 'equal' | 'delete' | 'insert'; value: T }> {
  const m = a.length;
  const n = b.length;

  // Guard against extreme quadratic inputs
  if (m * n > 250000) {
    const out: Array<{ type: 'equal' | 'delete' | 'insert'; value: T }> = [];
    const maxLen = Math.max(m, n);
    for (let i = 0; i < maxLen; i++) {
      if (i < m && i < n && equals(a[i], b[i])) {
        out.push({ type: 'equal', value: a[i] });
      } else {
        if (i < m) out.push({ type: 'delete', value: a[i] });
        if (i < n) out.push({ type: 'insert', value: b[i] });
      }
    }
    return out;
  }

  const dp: Int32Array[] = Array.from({ length: m + 1 }, () => new Int32Array(n + 1));
  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      if (equals(a[i], b[j])) {
        dp[i][j] = dp[i + 1][j + 1] + 1;
      } else {
        dp[i][j] = dp[i + 1][j] >= dp[i][j + 1] ? dp[i + 1][j] : dp[i][j + 1];
      }
    }
  }

  const result: Array<{ type: 'equal' | 'delete' | 'insert'; value: T }> = [];
  let i = 0;
  let j = 0;
  while (i < m && j < n) {
    if (equals(a[i], b[j])) {
      result.push({ type: 'equal', value: a[i] });
      i += 1;
      j += 1;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      result.push({ type: 'delete', value: a[i] });
      i += 1;
    } else {
      result.push({ type: 'insert', value: b[j] });
      j += 1;
    }
  }
  while (i < m) {
    result.push({ type: 'delete', value: a[i] });
    i += 1;
  }
  while (j < n) {
    result.push({ type: 'insert', value: b[j] });
    j += 1;
  }
  return result;
}

export function diffWords(left: string, right: string, ignoreCase = false): DiffToken[] {
  const splitTokens = (s: string) => s.match(/\s+|[^\s\p{P}]+|\p{P}/gu) ?? [];
  const leftTokens = splitTokens(left);
  const rightTokens = splitTokens(right);
  const eq = (a: string, b: string) => (ignoreCase ? a.toLowerCase() === b.toLowerCase() : a === b);
  return lcsDiff(leftTokens, rightTokens, eq).reduce<DiffToken[]>((acc, item) => {
    const prev = acc[acc.length - 1];
    if (prev && prev.type === item.type) {
      prev.value += item.value;
    } else {
      acc.push({ type: item.type, value: item.value });
    }
    return acc;
  }, []);
}

export function computeLineDiff(
  leftText: string,
  rightText: string,
  options: { ignoreCase: boolean; ignoreWhitespace: boolean }
): { lines: DiffLine[]; added: number; removed: number; unchanged: number } {
  const leftLines = leftText === '' ? [] : leftText.replace(/\r\n/g, '\n').replace(/\r/g, '\n').split('\n');
  const rightLines = rightText === '' ? [] : rightText.replace(/\r\n/g, '\n').replace(/\r/g, '\n').split('\n');

  const norm = (s: string) => {
    let out = s;
    if (options.ignoreWhitespace) out = out.replace(/\s+/g, ' ').trim();
    if (options.ignoreCase) out = out.toLowerCase();
    return out;
  };

  const raw = lcsDiff(leftLines, rightLines, (a, b) => norm(a) === norm(b));
  const lines: DiffLine[] = [];
  let leftLineNo = 1;
  let rightLineNo = 1;
  let added = 0;
  let removed = 0;
  let unchanged = 0;

  for (let i = 0; i < raw.length; i++) {
    const entry = raw[i];
    if (entry.type === 'equal') {
      lines.push({
        type: 'equal',
        text: entry.value,
        leftLineNo: leftLineNo++,
        rightLineNo: rightLineNo++,
      });
      unchanged += 1;
    } else if (entry.type === 'delete') {
      const next = raw[i + 1];
      const tokens = next && next.type === 'insert' ? diffWords(entry.value, next.value, options.ignoreCase) : undefined;
      lines.push({
        type: 'delete',
        text: entry.value,
        leftLineNo: leftLineNo++,
        rightLineNo: null,
        tokens: tokens ? tokens.filter((t) => t.type !== 'insert') : undefined,
      });
      removed += 1;
      if (next && next.type === 'insert') {
        lines.push({
          type: 'insert',
          text: next.value,
          leftLineNo: null,
          rightLineNo: rightLineNo++,
          tokens: tokens ? tokens.filter((t) => t.type !== 'delete') : undefined,
        });
        added += 1;
        i += 1;
      }
    } else {
      lines.push({
        type: 'insert',
        text: entry.value,
        leftLineNo: null,
        rightLineNo: rightLineNo++,
      });
      added += 1;
    }
  }

  return { lines, added, removed, unchanged };
}

function splitParagraphs(text: string): string[] {
  const cleaned = text.replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim();
  if (!cleaned) return [];
  return cleaned
    .split(/\n\s*\n+/)
    .map((p) => p.trim())
    .filter((p) => p.length > 0);
}

function computeSimilarity(a: string, b: string, ignoreCase: boolean): number {
  const norm = (s: string) => (ignoreCase ? s.toLowerCase() : s);
  const wordsA = norm(a).match(/[\p{L}\p{N}]+/gu) ?? [];
  const wordsB = norm(b).match(/[\p{L}\p{N}]+/gu) ?? [];
  if (wordsA.length === 0 && wordsB.length === 0) return 100;
  if (wordsA.length === 0 || wordsB.length === 0) return 0;

  const mapA = new Map<string, number>();
  for (const w of wordsA) mapA.set(w, (mapA.get(w) ?? 0) + 1);
  let overlap = 0;
  for (const w of wordsB) {
    const count = mapA.get(w) ?? 0;
    if (count > 0) {
      overlap += 1;
      mapA.set(w, count - 1);
    }
  }
  return Math.round(((2 * overlap) / (wordsA.length + wordsB.length)) * 100);
}

function countWordsSimple(text: string): number {
  const matches = text.match(/[\p{L}\p{N}]+(?:['’\-][\p{L}\p{N}]+)*/gu);
  return matches ? matches.length : 0;
}

export function compareParagraphs(
  leftText: string,
  rightText: string,
  options: { ignoreCase: boolean; trimSpaces: boolean }
): {
  rows: ParagraphComparisonRow[];
  identicalCount: number;
  modifiedCount: number;
  addedCount: number;
  removedCount: number;
  overallSimilarity: number;
} {
  const leftParas = splitParagraphs(leftText);
  const rightParas = splitParagraphs(rightText);
  const maxLen = Math.max(leftParas.length, rightParas.length);
  const rows: ParagraphComparisonRow[] = [];

  let identicalCount = 0;
  let modifiedCount = 0;
  let addedCount = 0;
  let removedCount = 0;

  const norm = (s: string) => {
    let out = s;
    if (options.trimSpaces) out = out.replace(/\s+/g, ' ').trim();
    if (options.ignoreCase) out = out.toLowerCase();
    return out;
  };

  for (let i = 0; i < maxLen; i++) {
    const l = leftParas[i] ?? '';
    const r = rightParas[i] ?? '';
    const lw = countWordsSimple(l);
    const rw = countWordsSimple(r);

    if (l && !r) {
      removedCount += 1;
      rows.push({
        index: i + 1,
        status: 'removed',
        leftText: l,
        rightText: '',
        similarity: 0,
        wordDelta: -lw,
        tokens: [{ type: 'delete', value: l }],
      });
    } else if (!l && r) {
      addedCount += 1;
      rows.push({
        index: i + 1,
        status: 'added',
        leftText: '',
        rightText: r,
        similarity: 0,
        wordDelta: rw,
        tokens: [{ type: 'insert', value: r }],
      });
    } else if (norm(l) === norm(r)) {
      identicalCount += 1;
      rows.push({
        index: i + 1,
        status: 'identical',
        leftText: l,
        rightText: r,
        similarity: 100,
        wordDelta: 0,
        tokens: [{ type: 'equal', value: r }],
      });
    } else {
      modifiedCount += 1;
      rows.push({
        index: i + 1,
        status: 'modified',
        leftText: l,
        rightText: r,
        similarity: computeSimilarity(l, r, options.ignoreCase),
        wordDelta: rw - lw,
        tokens: diffWords(l, r, options.ignoreCase),
      });
    }
  }

  const overallSimilarity =
    rows.length > 0 ? Math.round(rows.reduce((sum, row) => sum + row.similarity, 0) / rows.length) : 0;

  return { rows, identicalCount, modifiedCount, addedCount, removedCount, overallSimilarity };
}

export function formatUnifiedDiff(lines: DiffLine[]): string {
  return lines
    .map((line) => {
      if (line.type === 'insert') return `+ ${line.text}`;
      if (line.type === 'delete') return `- ${line.text}`;
      return `  ${line.text}`;
    })
    .join('\n');
}

export function downloadTextFile(filename: string, content: string, mimeType = 'text/plain;charset=utf-8'): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
