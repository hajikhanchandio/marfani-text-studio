import type { ToolCategory, ToolCategoryId, ToolDefinition, ToolSlug } from '../types/tools';

export const TOOL_CATEGORIES: ToolCategory[] = [
  {
    id: 'text-counting',
    name: 'Text Counting',
    shortDescription: 'Measure words, characters, bytes, lines, paragraphs, and reading estimates instantly.',
    order: 1,
  },
  {
    id: 'text-cleaning',
    name: 'Text Cleaning',
    shortDescription: 'Strip redundant spaces, duplicate entries, and stray blank lines from messy drafts.',
    order: 2,
  },
  {
    id: 'text-formatting',
    name: 'Text Formatting',
    shortDescription: 'Standardize capitalization across headlines, body copy, and technical documentation.',
    order: 3,
  },
  {
    id: 'text-conversion',
    name: 'Text Conversion',
    shortDescription: 'Encode and decode URL query strings and HTML entities safely inside your browser.',
    order: 4,
  },
  {
    id: 'text-analysis',
    name: 'Text Analysis',
    shortDescription: 'Inspect Unicode code points, UTF-8 bytes, scripts, and hidden formatting characters.',
    order: 5,
  },
  {
    id: 'text-comparison',
    name: 'Text Comparison',
    shortDescription: 'Compare revisions line by line or paragraph by paragraph to pinpoint every change.',
    order: 6,
  },
];

export const TOOLS: ToolDefinition[] = [
  {
    slug: 'word-counter',
    name: 'Word Counter',
    shortName: 'Word Counter',
    category: 'text-counting',
    summary: 'Count words, unique vocabulary, sentences, paragraphs, and estimated reading time.',
    description:
      'Analyze articles, reports, and social drafts with instant word, unique word, sentence, paragraph, and reading-time totals. Inspect top recurring words as you type.',
    seoTitle: 'Word Counter – Marfani Text Studio',
    seoDescription:
      'Count words, unique terms, sentences, paragraphs, and reading time directly in your browser with Marfani Text Studio.',
    keywords: ['word count', 'words', 'reading time', 'speaking time', 'frequency', 'essay counter'],
    popular: true,
    workspaceType: 'counter',
    sampleInput:
      'Clear writing saves time for every reader. Whether you are drafting a product announcement, revising a research brief, or preparing a keynote script, knowing your exact word count helps keep ideas focused and direct.\n\nPaste any draft here to review word totals, sentence structure, reading time, and your most frequently used terms. Every calculation happens directly inside your browser.',
    filePrefix: 'word-count-report',
    usageSteps: [
      'Type or paste your text directly into the editor panel.',
      'Review live word, character, sentence, paragraph, and reading time figures above the workspace.',
      'Check the recurring word frequency table to refine overused phrasing.',
      'Copy the full text summary or download a plain-text report when finished.',
    ],
    faqs: [
      {
        question: 'How is reading time estimated?',
        answer: 'Reading time uses an average silent reading speed of 225 words per minute, and speaking time uses 150 words per minute.',
      },
      {
        question: 'Does my text leave my device?',
        answer: 'No. All counts and frequency breakdowns run locally in your browser without sending your text anywhere.',
      },
    ],
  },
  {
    slug: 'character-counter',
    name: 'Character Counter',
    shortName: 'Character Counter',
    category: 'text-counting',
    summary: 'Track characters with and without spaces, UTF-8 byte length, and common writing limits.',
    description:
      'Check exact character lengths including and excluding spaces, letters, digits, punctuation, and UTF-8 bytes against common headline, meta description, and social limits.',
    seoTitle: 'Character Counter – Marfani Text Studio',
    seoDescription:
      'Measure characters with and without spaces, UTF-8 bytes, and common publishing limits with Marfani Text Studio.',
    keywords: ['character count', 'length', 'utf-8 bytes', 'meta description', 'title limit', 'letter counter'],
    popular: true,
    workspaceType: 'counter',
    sampleInput:
      'Marfani Text Studio keeps everyday editing, cleaning, formatting, and comparison tasks inside one focused workspace.',
    filePrefix: 'character-count-report',
    usageSteps: [
      'Paste a headline, meta description, social caption, or code snippet into the editor.',
      'Monitor total characters, characters excluding spaces, letters, digits, and UTF-8 byte size.',
      'Compare your current length against practical editorial benchmarks shown beneath the editor.',
    ],
    faqs: [
      {
        question: 'Why are UTF-8 bytes sometimes higher than the character count?',
        answer: 'Standard English ASCII letters take 1 byte each, while accented characters, non-Latin scripts, and symbols use 2 to 4 bytes in UTF-8.',
      },
      {
        question: 'How are emojis counted?',
        answer: 'Individual Unicode code points are counted rather than splitting surrogate pairs into two halves.',
      },
    ],
  },
  {
    slug: 'line-counter',
    name: 'Line Counter',
    shortName: 'Line Counter',
    category: 'text-counting',
    summary: 'Count total, non-empty, and blank lines along with shortest, average, and longest line lengths.',
    description:
      'Inspect line counts for logs, CSV snippets, poems, mailing lists, and code blocks. Spot blank lines and compare longest and average line widths instantly.',
    seoTitle: 'Line Counter – Marfani Text Studio',
    seoDescription:
      'Count total, non-empty, and blank lines with longest and average line statistics in Marfani Text Studio.',
    keywords: ['line count', 'rows', 'empty lines', 'line length', 'newline counter'],
    popular: false,
    workspaceType: 'counter',
    sampleInput:
      'Product Overview\n\n- Fast browser-based text utilities\n- Consistent workspace across all devices\n- Instant copy and file downloads\n\nRelease Checklist\n- Verify copy and formatting\n- Check line widths before publishing',
    filePrefix: 'line-count-report',
    usageSteps: [
      'Paste multi-line text, lists, or notes into the editor.',
      'Check total lines, non-empty lines, blank lines, and longest line length in real time.',
      'Download a structured report if you need to archive line statistics.',
    ],
    faqs: [
      {
        question: 'Does a line containing only spaces count as blank?',
        answer: 'Yes. Lines with only spaces or tabs are reported under blank lines so non-empty counts reflect actual content.',
      },
    ],
  },
  {
    slug: 'remove-extra-spaces',
    name: 'Remove Extra Spaces',
    shortName: 'Remove Extra Spaces',
    category: 'text-cleaning',
    summary: 'Collapse repeated spaces, trim leading and trailing whitespace, and normalize blank lines.',
    description:
      'Clean pasted PDF text, spreadsheets, and email threads by collapsing multiple consecutive spaces, converting tabs to spaces, trimming lines, and limiting extra blank lines.',
    seoTitle: 'Remove Extra Spaces – Marfani Text Studio',
    seoDescription:
      'Clean repeated spaces, trim line edges, convert tabs, and collapse excessive blank lines in Marfani Text Studio.',
    keywords: ['trim spaces', 'whitespace', 'double spaces', 'clean text', 'normalize spacing'],
    popular: true,
    workspaceType: 'transform',
    sampleInput:
      '   Quarterly   Summary    Report   \n\n\n\n  Total   active   regions:\t\t14   markets  \n  Notes:    Double   spaces   and  tabs  removed cleanly.   ',
    filePrefix: 'cleaned-spaces',
    usageSteps: [
      'Paste text containing irregular spacing, tabs, or extra line breaks.',
      'Toggle trimming, space collapsing, tab conversion, and blank line normalization as needed.',
      'Copy the cleaned output or send it back into the input editor for further edits.',
    ],
    faqs: [
      {
        question: 'Does this remove single line breaks inside lists?',
        answer: 'No. Single line breaks are preserved; only consecutive blank lines beyond one empty row are collapsed when that option is enabled.',
      },
    ],
  },
  {
    slug: 'remove-duplicate-lines',
    name: 'Remove Duplicate Lines',
    shortName: 'Remove Duplicate Lines',
    category: 'text-cleaning',
    summary: 'Deduplicate repeated rows while preserving first occurrence, with optional sorting.',
    description:
      'Filter repeated entries from email lists, keyword lists, tags, or logs. Control case sensitivity, leading/trailing whitespace trimming, blank line handling, and alphabetical sorting.',
    seoTitle: 'Remove Duplicate Lines – Marfani Text Studio',
    seoDescription:
      'Deduplicate repeated lines from lists and logs with case, trim, and sorting controls in Marfani Text Studio.',
    keywords: ['dedupe', 'unique lines', 'duplicate remover', 'clean list', 'sort unique'],
    popular: true,
    workspaceType: 'transform',
    sampleInput:
      'design@marfanitechnologies.com\nsupport@marfanitechnologies.com\nDESIGN@marfanitechnologies.com\nops@marfanitechnologies.com\nsupport@marfanitechnologies.com\n  ops@marfanitechnologies.com  \npress@marfanitechnologies.com',
    filePrefix: 'unique-lines',
    usageSteps: [
      'Paste any newline-separated list into the input panel.',
      'Choose whether matching should be case-sensitive or trim surrounding spaces first.',
      'Optionally sort the resulting unique lines alphabetically, then copy or download.',
    ],
    faqs: [
      {
        question: 'Which copy of a duplicate line is kept?',
        answer: 'The first occurrence is preserved in its original order unless alphabetical sorting is turned on.',
      },
    ],
  },
  {
    slug: 'remove-blank-lines',
    name: 'Remove Blank Lines',
    shortName: 'Remove Blank Lines',
    category: 'text-cleaning',
    summary: 'Delete empty or whitespace-only lines, or collapse runs of blank lines down to one.',
    description:
      'Tighten spacing in documents, code extracts, and scraped notes by removing blank lines completely or collapsing consecutive empty rows into a single separator line.',
    seoTitle: 'Remove Blank Lines – Marfani Text Studio',
    seoDescription:
      'Remove empty and whitespace-only lines or keep a single paragraph break in Marfani Text Studio.',
    keywords: ['empty lines', 'strip blank lines', 'remove newlines', 'compact text'],
    popular: false,
    workspaceType: 'transform',
    sampleInput:
      'First item\n\n\nSecond item\n   \nThird item\n\n\n\nFourth item\n',
    filePrefix: 'no-blank-lines',
    usageSteps: [
      'Paste text with unwanted empty lines into the editor.',
      'Choose whether whitespace-only lines count as blank or enable keeping a single blank line between paragraphs.',
      'Copy or download the tightened result.',
    ],
    faqs: [
      {
        question: 'Can I keep normal paragraph spacing while removing double blanks?',
        answer: 'Yes. Enable "Keep single blank line between paragraphs" to preserve readability while removing extra gaps.',
      },
    ],
  },
  {
    slug: 'uppercase-converter',
    name: 'Uppercase Converter',
    shortName: 'Uppercase Converter',
    category: 'text-formatting',
    summary: 'Convert any text block to uppercase letters immediately without altering punctuation.',
    description:
      'Transform headings, labels, acronyms, and legal notices into clean uppercase text while keeping numbers, punctuation, and line structure intact.',
    seoTitle: 'Uppercase Converter – Marfani Text Studio',
    seoDescription:
      'Convert any text to uppercase letters instantly inside your browser with Marfani Text Studio.',
    keywords: ['uppercase', 'all caps', 'capitalize', 'caps converter', 'text case'],
    popular: false,
    workspaceType: 'transform',
    sampleInput:
      'Marfani Text Studio: Powerful Text Tools. One Workspace.\nDesigned for clarity, speed, and consistency.',
    filePrefix: 'uppercase-text',
    usageSteps: [
      'Type or paste text in the input panel.',
      'The uppercase conversion updates automatically in the output panel.',
      'Use Copy or Download to save the converted result.',
    ],
    faqs: [
      {
        question: 'Are international accented letters converted properly?',
        answer: 'Yes. Standard Unicode case mapping converts accented characters across Latin and other cased scripts.',
      },
    ],
  },
  {
    slug: 'lowercase-converter',
    name: 'Lowercase Converter',
    shortName: 'Lowercase Converter',
    category: 'text-formatting',
    summary: 'Convert uppercase or mixed-case copy into uniform lowercase text instantly.',
    description:
      'Standardize shouted copy, email addresses, slugs, and mixed-case imports into clean lowercase text in a single step.',
    seoTitle: 'Lowercase Converter – Marfani Text Studio',
    seoDescription:
      'Convert mixed-case or uppercase text to clean lowercase instantly with Marfani Text Studio.',
    keywords: ['lowercase', 'small letters', 'normalize case', 'text case'],
    popular: false,
    workspaceType: 'transform',
    sampleInput:
      'GLOBAL RELEASE NOTES — PHASE TWO\nAll Workspace Utilities Are Ready For Immediate Review.',
    filePrefix: 'lowercase-text',
    usageSteps: [
      'Paste uppercase or inconsistent text into the left editor.',
      'Review the normalized lowercase version immediately on the right.',
      'Copy, download, or swap the output back into the editor.',
    ],
    faqs: [
      {
        question: 'Does lowercase conversion affect numbers or symbols?',
        answer: 'No. Digits, punctuation, whitespace, and symbols remain completely unchanged.',
      },
    ],
  },
  {
    slug: 'title-case-converter',
    name: 'Title Case Converter',
    shortName: 'Title Case Converter',
    category: 'text-formatting',
    summary: 'Capitalize headlines smartly while keeping short words lowercase and preserving acronyms.',
    description:
      'Format article headlines, deck titles, and section headers with clean title casing. Optionally keep minor words like "and", "of", and "the" lowercase and preserve existing acronyms.',
    seoTitle: 'Title Case Converter – Marfani Text Studio',
    seoDescription:
      'Format headlines and titles with smart minor-word rules and acronym preservation in Marfani Text Studio.',
    keywords: ['title case', 'headline case', 'capitalize words', 'ap style', 'grammar case'],
    popular: true,
    workspaceType: 'transform',
    sampleInput:
      'the future of clear writing for remote teams and product designers\nbuilding an accessible FAQ page with plain language',
    filePrefix: 'title-case-text',
    usageSteps: [
      'Enter one or more headlines or titles on separate lines.',
      'Toggle smart minor-word capitalization and acronym preservation.',
      'Copy the polished headlines directly into your document or CMS.',
    ],
    faqs: [
      {
        question: 'Are the first and last words of a title always capitalized?',
        answer: 'Yes. Even when minor-word rules are active, the first word, last word, and words after colons or sentence punctuation are capitalized.',
      },
    ],
  },
  {
    slug: 'sentence-case-converter',
    name: 'Sentence Case Converter',
    shortName: 'Sentence Case Converter',
    category: 'text-formatting',
    summary: 'Convert all-caps or mixed headlines into natural sentence case across multiple paragraphs.',
    description:
      'Restore readable sentence capitalization by uppercasing the start of each sentence and line while optionally preserving acronyms and the standalone pronoun "I".',
    seoTitle: 'Sentence Case Converter – Marfani Text Studio',
    seoDescription:
      'Convert all-caps or irregular copy into natural sentence case with acronym preservation in Marfani Text Studio.',
    keywords: ['sentence case', 'fix caps', 'paragraph case', 'capitalize sentences'],
    popular: false,
    workspaceType: 'transform',
    sampleInput:
      'THIS DRAFT WAS PASTED IN ALL CAPS. WHEN I REVIEWED IT, THE HEADINGS NEEDED CLEANER READABILITY FOR OUR PDF EXPORT AND FAQ SECTION!',
    filePrefix: 'sentence-case-text',
    usageSteps: [
      'Paste uppercase or unevenly capitalized prose into the input editor.',
      'Toggle acronym preservation and standalone pronoun capitalization as needed.',
      'Copy or download the updated text immediately.',
    ],
    faqs: [
      {
        question: 'What happens to acronyms like PDF or FAQ?',
        answer: 'When "Preserve uppercase acronyms" is enabled, words written entirely in two or more uppercase letters remain unchanged.',
      },
    ],
  },
  {
    slug: 'url-encoder-decoder',
    name: 'URL Encoder/Decoder',
    shortName: 'URL Encoder/Decoder',
    category: 'text-conversion',
    summary: 'Percent-encode or decode query parameters and full web URLs safely in the browser.',
    description:
      'Switch between encoding and decoding modes for individual query parameters or complete URLs. Helpful error notices highlight malformed percent-encoded sequences.',
    seoTitle: 'URL Encoder & Decoder – Marfani Text Studio',
    seoDescription:
      'Encode or decode URL query components and complete web addresses safely in your browser with Marfani Text Studio.',
    keywords: ['url encode', 'url decode', 'percent encoding', 'query string', 'uri encoder'],
    popular: true,
    workspaceType: 'transform',
    sampleInput:
      'https://example.com/search?q=text studio & tools&lang=en-US#results',
    filePrefix: 'url-converted',
    usageSteps: [
      'Select Encode or Decode mode and choose Component (parameter value) or Full URI.',
      'Paste your string or URL into the editor to inspect the live conversion.',
      'Use Swap to reverse an encoded output back into plain text for verification.',
    ],
    faqs: [
      {
        question: 'When should I choose Component vs Full URI?',
        answer: 'Use Component for query parameter values that should escape &, =, ?, and /. Use Full URI to keep URL structure intact while encoding spaces and special characters.',
      },
    ],
  },
  {
    slug: 'html-entity-encoder-decoder',
    name: 'HTML Entity Encoder/Decoder',
    shortName: 'HTML Entity Encoder/Decoder',
    category: 'text-conversion',
    summary: 'Escape special HTML markup characters or decode named, decimal, and hex entities.',
    description:
      'Safely encode reserved HTML characters (<, >, &, quotes) and non-ASCII symbols into entities, or decode named, decimal, and hexadecimal entities back into readable text.',
    seoTitle: 'HTML Entity Encoder & Decoder – Marfani Text Studio',
    seoDescription:
      'Encode special characters to HTML entities or decode named and numeric entities locally in Marfani Text Studio.',
    keywords: ['html entities', 'escape html', 'unescape html', 'html encode', 'html decode'],
    popular: false,
    workspaceType: 'transform',
    sampleInput:
      '<section class="note">\n  <p>Marfani Text Studio &copy; 2026 &mdash; Fast "local" text tools &amp; utilities.</p>\n</section>',
    filePrefix: 'html-entities',
    usageSteps: [
      'Choose Encode to escape markup or Decode to convert entities back to characters.',
      'In Encode mode, pick reserved HTML characters only, non-ASCII characters, or full numeric entities.',
      'Copy the resulting markup or download it as a text file.',
    ],
    faqs: [
      {
        question: 'Which entity formats are supported when decoding?',
        answer: 'Decoding handles common named entities (such as &amp;, &lt;, &copy;, &mdash;), decimal references (&#169;), and hexadecimal references (&#x00A9;).',
      },
    ],
  },
  {
    slug: 'unicode-inspector',
    name: 'Unicode Inspector',
    shortName: 'Unicode Inspector',
    category: 'text-analysis',
    summary: 'Inspect code points, UTF-8/UTF-16 encodings, HTML entities, and hidden characters.',
    description:
      'Break any string down character by character to reveal Unicode code points, UTF-8 byte sequences, UTF-16 code units, HTML and escape notations, and invisible characters.',
    seoTitle: 'Unicode Inspector – Marfani Text Studio',
    seoDescription:
      'Inspect Unicode code points, UTF-8 bytes, UTF-16 units, and invisible characters in Marfani Text Studio.',
    keywords: ['unicode', 'code point', 'utf-8', 'utf-16', 'invisible characters', 'non-breaking space', 'zero width'],
    popular: true,
    workspaceType: 'unicode',
    sampleInput: 'Café\u00A0—\u200BMarfani Text Studio™ ✓',
    filePrefix: 'unicode-inspection',
    usageSteps: [
      'Paste any word, symbol, pasted string, or suspicious snippet into the editor.',
      'Filter by All, Non-ASCII only, or Hidden & control characters to spot stray formatting.',
      'Compare NFC, NFD, NFKC, and NFKD normalization forms or export the full breakdown as CSV.',
    ],
    faqs: [
      {
        question: 'How can this help fix unexpected formatting bugs?',
        answer: 'Copied text often hides non-breaking spaces (U+00A0), zero-width spaces (U+200B), or smart quotes. Filtering by hidden characters reveals them instantly.',
      },
    ],
  },
  {
    slug: 'text-difference-checker',
    name: 'Text Difference Checker',
    shortName: 'Text Difference Checker',
    category: 'text-comparison',
    summary: 'Compare two text drafts line by line and word by word to spot additions and deletions.',
    description:
      'Place original and revised text side by side to review exact additions, deletions, and inline word changes with ignore-case and ignore-whitespace options.',
    seoTitle: 'Text Difference Checker – Marfani Text Studio',
    seoDescription:
      'Compare original and revised text line by line with highlighted word changes in Marfani Text Studio.',
    keywords: ['diff checker', 'compare text', 'text diff', 'find differences', 'revision compare'],
    popular: true,
    workspaceType: 'diff',
    sampleInput:
      'Marfani Text Studio provides fast tools.\nAll edits run locally in your browser.\nExport results as plain text files.\nBuilt for writers and editors worldwide.',
    sampleInputSecondary:
      'Marfani Text Studio provides fast, reliable tools.\nAll edits run locally inside your browser.\nExport results as plain text or CSV files.\nBuilt for writers, analysts, and editors worldwide.\nNo account required to get started.',
    filePrefix: 'text-diff',
    usageSteps: [
      'Paste the original version in the left editor and the revised version in the right editor.',
      'Switch between Unified and Side-by-Side views or toggle case and whitespace options.',
      'Copy or download the unified diff summary for review notes.',
    ],
    faqs: [
      {
        question: 'Can I ignore capitalization or extra spacing differences?',
        answer: 'Yes. Use the Ignore case and Ignore extra whitespace toggles to focus strictly on wording changes.',
      },
    ],
  },
  {
    slug: 'paragraph-comparison',
    name: 'Paragraph Comparison',
    shortName: 'Paragraph Comparison',
    category: 'text-comparison',
    summary: 'Align and compare multi-paragraph documents with similarity percentages and word deltas.',
    description:
      'Review long-form drafts paragraph by paragraph. Identify identical, modified, added, and removed paragraphs with word count deltas and inline change highlights.',
    seoTitle: 'Paragraph Comparison – Marfani Text Studio',
    seoDescription:
      'Compare multi-paragraph documents with word count deltas, similarity percentages, and inline highlights.',
    keywords: ['paragraph compare', 'document compare', 'draft revision', 'similarity checker'],
    popular: false,
    workspaceType: 'paragraph-compare',
    sampleInput:
      'Our workspace brings everyday text utilities together under one consistent interface.\n\nEach tool processes input directly inside the browser so drafts remain private and responsive.\n\nUsers can copy output with one click or download a clean text file.',
    sampleInputSecondary:
      'Our workspace brings everyday text utilities together under one clean, consistent interface.\n\nEach tool processes input directly inside your browser so sensitive drafts remain private and fast.\n\nUsers can copy output in one click or download formatted text reports.\n\nAdditional utilities are organized by clear workflow categories.',
    filePrefix: 'paragraph-comparison',
    usageSteps: [
      'Paste original paragraphs on the left and revised paragraphs on the right, separated by blank lines.',
      'Filter by All, Modified, Added/Removed, or Identical to focus your editorial review.',
      'Review similarity percentage and word delta for every paragraph, then download a summary report.',
    ],
    faqs: [
      {
        question: 'How is paragraph similarity calculated?',
        answer: 'Similarity measures shared word overlap between corresponding original and revised paragraphs on a 0% to 100% scale.',
      },
    ],
  },
];

export function getToolBySlug(slug: string): ToolDefinition | undefined {
  return TOOLS.find((t) => t.slug === slug);
}

export function getCategoryById(id: ToolCategoryId): ToolCategory {
  return TOOL_CATEGORIES.find((c) => c.id === id) ?? TOOL_CATEGORIES[0];
}

export function getToolsByCategory(id: ToolCategoryId): ToolDefinition[] {
  return TOOLS.filter((t) => t.category === id);
}

export function getRelatedTools(tool: ToolDefinition, limit = 3): ToolDefinition[] {
  const sameCategory = TOOLS.filter((t) => t.category === tool.category && t.slug !== tool.slug);
  if (sameCategory.length >= limit) return sameCategory.slice(0, limit);
  const popularOthers = TOOLS.filter((t) => t.slug !== tool.slug && t.category !== tool.category && t.popular);
  return [...sameCategory, ...popularOthers].slice(0, limit);
}

export function searchTools(query: string, category: ToolCategoryId | 'all' = 'all'): ToolDefinition[] {
  const trimmed = query.trim().toLowerCase();
  return TOOLS.filter((tool) => {
    if (category !== 'all' && tool.category !== category) return false;
    if (!trimmed) return true;
    const categoryName = getCategoryById(tool.category).name.toLowerCase();
    return (
      tool.name.toLowerCase().includes(trimmed) ||
      tool.summary.toLowerCase().includes(trimmed) ||
      tool.description.toLowerCase().includes(trimmed) ||
      categoryName.includes(trimmed) ||
      tool.keywords.some((k) => k.toLowerCase().includes(trimmed))
    );
  });
}

export const POPULAR_TOOL_SLUGS: ToolSlug[] = TOOLS.filter((t) => t.popular).map((t) => t.slug);
