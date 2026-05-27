import { marked } from "marked";

const MARKDOWN_HINTS: RegExp[] = [
  /^#{1,6}\s+\S/m,
  /\*\*[^*\n]+\*\*/,
  /(^|\s)\*[^*\n]+\*(\s|$)/,
  /(^|\s)_[^_\n]+_(\s|$)/,
  /(^|\s)~~[^~\n]+~~/,
  /\[[^\]\n]+\]\([^)\n]+\)/,
  /!\[[^\]\n]*\]\([^)\n]+\)/,
  /^[-*+]\s+\S/m,
  /^\d+\.\s+\S/m,
  /^>\s+\S/m,
  /^```/m,
  /^---+\s*$/m,
  /`[^`\n]+`/,
];

export function looksLikeMarkdown(text: string): boolean {
  if (text.length < 3) return false;
  return MARKDOWN_HINTS.some((re) => re.test(text));
}

export function markdownToHtml(text: string): string {
  return marked.parse(text, { async: false, breaks: false, gfm: true }) as string;
}
