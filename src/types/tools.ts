export type ToolCategoryId =
  | 'text-counting'
  | 'text-cleaning'
  | 'text-formatting'
  | 'text-conversion'
  | 'text-analysis'
  | 'text-comparison';

export type ToolSlug =
  | 'word-counter'
  | 'character-counter'
  | 'line-counter'
  | 'remove-extra-spaces'
  | 'remove-duplicate-lines'
  | 'remove-blank-lines'
  | 'uppercase-converter'
  | 'lowercase-converter'
  | 'title-case-converter'
  | 'sentence-case-converter'
  | 'url-encoder-decoder'
  | 'html-entity-encoder-decoder'
  | 'unicode-inspector'
  | 'text-difference-checker'
  | 'paragraph-comparison';

export type ToolWorkspaceType =
  | 'counter'
  | 'transform'
  | 'unicode'
  | 'diff'
  | 'paragraph-compare';

export interface ToolCategory {
  id: ToolCategoryId;
  name: string;
  shortDescription: string;
  order: number;
}

export interface ToolFaq {
  question: string;
  answer: string;
}

export interface ToolDefinition {
  slug: ToolSlug;
  name: string;
  shortName: string;
  category: ToolCategoryId;
  summary: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  popular: boolean;
  workspaceType: ToolWorkspaceType;
  sampleInput: string;
  sampleInputSecondary?: string;
  filePrefix: string;
  usageSteps: string[];
  faqs: ToolFaq[];
}

export interface TextMetrics {
  words: number;
  uniqueWords: number;
  characters: number;
  charactersNoSpaces: number;
  letters: number;
  digits: number;
  spaces: number;
  punctuation: number;
  lines: number;
  nonEmptyLines: number;
  blankLines: number;
  paragraphs: number;
  sentences: number;
  utf8Bytes: number;
  readingTimeMinutes: number;
  speakingTimeMinutes: number;
  avgWordLength: number;
  avgWordsPerSentence: number;
  longestLineLength: number;
  shortestNonEmptyLineLength: number;
  avgLineLength: number;
  topWords: Array<{ word: string; count: number; percentage: number }>;
}

export interface UnicodeCharInfo {
  index: number;
  char: string;
  displayLabel: string;
  codePointHex: string;
  codePointDec: number;
  utf8Hex: string;
  utf8ByteLength: number;
  utf16Hex: string;
  htmlEntity: string;
  jsEscape: string;
  categoryLabel: string;
  isAscii: boolean;
  isWhitespace: boolean;
  isControlOrInvisible: boolean;
}

export type DiffOpType = 'equal' | 'insert' | 'delete';

export interface DiffToken {
  type: DiffOpType;
  value: string;
}

export interface DiffLine {
  type: DiffOpType;
  text: string;
  leftLineNo: number | null;
  rightLineNo: number | null;
  tokens?: DiffToken[];
}

export interface ParagraphComparisonRow {
  index: number;
  status: 'identical' | 'modified' | 'added' | 'removed';
  leftText: string;
  rightText: string;
  similarity: number;
  wordDelta: number;
  tokens: DiffToken[];
}
