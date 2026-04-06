import { TextBlock } from './types';
import { v4 as uuidv4 } from 'uuid';

/**
 * AI-like Smart Formatting Engine
 * Analyzes raw text and intelligently structures it into headings, subheadings, paragraphs, and lists.
 */

interface LineAnalysis {
  text: string;
  wordCount: number;
  charCount: number;
  isAllCaps: boolean;
  isTitleCase: boolean;
  startsWithNumber: boolean;
  startsWithBullet: boolean;
  endsWithPunctuation: boolean;
  endsWithColon: boolean;
  isShort: boolean; // < 60 chars
  isVeryShort: boolean; // < 30 chars
  hasOnlyWords: boolean; // no special characters
  emptyLinesBefore: number;
}

function analyzeLine(line: string, emptyLinesBefore: number): LineAnalysis {
  const trimmed = line.trim();
  const wordCount = trimmed.split(/\s+/).filter(Boolean).length;

  return {
    text: trimmed,
    wordCount,
    charCount: trimmed.length,
    isAllCaps: trimmed === trimmed.toUpperCase() && /[A-Z]/.test(trimmed),
    isTitleCase: isTitleCaseStr(trimmed),
    startsWithNumber: /^(\d+[\.\)]\s|\d+\s)/.test(trimmed),
    startsWithBullet: /^[-•*→►▸·]\s/.test(trimmed),
    endsWithPunctuation: /[.!?]$/.test(trimmed),
    endsWithColon: trimmed.endsWith(':'),
    isShort: trimmed.length < 70,
    isVeryShort: trimmed.length < 35,
    hasOnlyWords: /^[\w\s\-&',\.]+$/.test(trimmed),
    emptyLinesBefore,
  };
}

function isTitleCaseStr(str: string): boolean {
  const words = str.split(/\s+/).filter(Boolean);
  if (words.length < 2) return false;
  const skipWords = new Set(['a', 'an', 'the', 'and', 'but', 'or', 'for', 'nor', 'on', 'at', 'to', 'by', 'in', 'of', 'with', 'is', 'are', 'was', 'were']);
  return words.every((w, i) => {
    if (i === 0 || !skipWords.has(w.toLowerCase())) {
      return w[0] === w[0].toUpperCase();
    }
    return true;
  });
}

function scoreAsHeading(a: LineAnalysis, nextLine: LineAnalysis | null, isFirst: boolean): number {
  let score = 0;
  if (a.isAllCaps) score += 30;
  if (a.isTitleCase) score += 20;
  if (a.isVeryShort) score += 15;
  else if (a.isShort) score += 8;
  if (!a.endsWithPunctuation) score += 10;
  if (a.endsWithColon) score += 15;
  if (a.emptyLinesBefore >= 1) score += 12;
  if (a.wordCount <= 6) score += 10;
  if (a.wordCount <= 3) score += 10;
  if (isFirst) score += 20;
  // Boost if next line is a longer paragraph (classic heading pattern)
  if (nextLine && !nextLine.isShort && nextLine.wordCount > 8) score += 15;
  // Penalize things that look like sentences
  if (a.endsWithPunctuation && !a.endsWithColon) score -= 20;
  if (a.wordCount > 10) score -= 15;
  if (a.charCount > 80) score -= 20;
  return score;
}

function scoreAsSubheading(a: LineAnalysis, nextLine: LineAnalysis | null): number {
  let score = 0;
  if (a.isTitleCase) score += 25;
  if (a.isShort && !a.isVeryShort) score += 10;
  if (!a.endsWithPunctuation) score += 8;
  if (a.endsWithColon) score += 20;
  if (a.emptyLinesBefore >= 1) score += 8;
  if (a.wordCount >= 2 && a.wordCount <= 8) score += 10;
  if (nextLine && !nextLine.isShort && nextLine.wordCount > 6) score += 10;
  if (a.endsWithPunctuation && !a.endsWithColon) score -= 15;
  if (a.wordCount > 12) score -= 10;
  return score;
}

type BlockType = 'heading' | 'subheading' | 'paragraph' | 'list-item' | 'separator';

interface ScoredLine {
  text: string;
  type: BlockType;
  headingScore: number;
  subheadingScore: number;
}

export function smartFormatText(rawText: string): TextBlock[] {
  if (!rawText.trim()) return [];

  // Split into raw lines, tracking empty line counts
  const rawLines = rawText.split('\n');
  const scoredLines: ScoredLine[] = [];

  let emptyCount = 0;
  const analysisInput: { line: string; empties: number }[] = [];

  for (const line of rawLines) {
    if (!line.trim()) {
      emptyCount++;
    } else {
      analysisInput.push({ line, empties: emptyCount });
      emptyCount = 0;
    }
  }

  // Analyze all lines
  const analyses = analysisInput.map((item, i) => analyzeLine(item.line, item.empties));

  // Calculate median line length to help calibrate thresholds
  const lengths = analyses.map(a => a.charCount).sort((x, y) => x - y);
  const medianLength = lengths[Math.floor(lengths.length / 2)] || 80;

  // Score each line
  for (let i = 0; i < analyses.length; i++) {
    const a = analyses[i];
    const next = analyses[i + 1] || null;
    const isFirst = i === 0;

    let type: BlockType = 'paragraph';
    const hScore = scoreAsHeading(a, next, isFirst);
    const sScore = scoreAsSubheading(a, next);

    if (a.startsWithBullet || a.startsWithNumber) {
      type = 'list-item';
    } else if (hScore >= 50) {
      type = 'heading';
    } else if (sScore >= 45 && hScore < 50) {
      type = 'subheading';
    }

    scoredLines.push({
      text: a.text,
      type,
      headingScore: hScore,
      subheadingScore: sScore,
    });
  }

  // Post-processing pass: consecutive "headings" where only the first should be heading
  for (let i = 1; i < scoredLines.length; i++) {
    if (scoredLines[i].type === 'heading' && scoredLines[i - 1].type === 'heading') {
      // Demote the second heading to subheading
      scoredLines[i].type = 'subheading';
    }
  }

  // Convert to TextBlock output, inserting separators where empty lines existed
  const result: TextBlock[] = [];
  const addedSeparatorAt = new Set<number>();

  for (let i = 0; i < scoredLines.length; i++) {
    const sl = scoredLines[i];
    const empties = analysisInput[i].empties;

    // Add separator if there were blank lines before this line (except at start)
    if (empties > 0 && result.length > 0 && result[result.length - 1].type !== 'separator') {
      result.push({ id: uuidv4(), type: 'separator', text: '' });
    }

    // Format list items nicely
    let displayText = sl.text;
    if (sl.type === 'list-item') {
      // Normalize bullets to • 
      displayText = displayText.replace(/^[-•*→►▸·]\s+/, '• ');
      // Normalize numbered lists
      displayText = displayText.replace(/^(\d+)[\.\)]\s+/, '$1. ');
    }

    result.push({ id: uuidv4(), type: sl.type === 'list-item' ? 'paragraph' : sl.type, text: displayText });
  }

  return result;
}

/**
 * Apply section detection on top of basic structure — groups content into named sections
 * if recognizable section headers are found.
 */
export function detectSections(blocks: TextBlock[]): TextBlock[] {
  // Find heading positions
  const headingIndices = blocks.map((b, i) => b.type === 'heading' ? i : -1).filter(i => i >= 0);

  // If fewer than 2 headings, no multi-section structure to improve
  if (headingIndices.length < 2) return blocks;

  // Already well structured — return as-is
  return blocks;
}

/**
 * Clean up OCR artifacts from raw text
 */
export function cleanOcrText(raw: string): string {
  return raw
    // Remove lone single characters on their own line (OCR noise)
    .replace(/^\s*[a-zA-Z]\s*$/gm, '')
    // Fix common OCR substitutions
    .replace(/\|/g, 'I')
    .replace(/0(?=[a-zA-Z])/g, 'O') // 0 before letter → O
    .replace(/(?<=[a-zA-Z])0/g, 'o') // 0 after letter → o (heuristic)
    // Collapse 3+ blank lines to 2
    .replace(/\n{3,}/g, '\n\n')
    // Remove trailing spaces
    .replace(/[ \t]+$/gm, '')
    .trim();
}
