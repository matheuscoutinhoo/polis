import type { LessonBlock } from "./content";

// Reading structure of a lesson, derived from its blocks: the headings split it
// into sections (navigable and tracked while reading) and each section lists the
// kinds of highlighted blocks it contains, so the outline can preview them.

export type HighlightKind = "definition" | "example" | "quote" | "comparison" | "limit";

export type LessonSection = {
  /** Anchor of the section heading; null for blocks before the first heading. */
  id: string | null;
  title: string | null;
  blocks: LessonBlock[];
  kinds: HighlightKind[];
};

const KIND_ORDER: HighlightKind[] = ["definition", "example", "quote", "comparison", "limit"];

function slug(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60)
    .replace(/-+$/, "");
}

export function lessonSections(blocks: LessonBlock[]): LessonSection[] {
  const sections: LessonSection[] = [];
  const used = new Map<string, number>();
  let current: LessonSection | null = null;
  for (const block of blocks) {
    if (block.type === "heading") {
      const base = `secao-${slug(block.text) || "sem-titulo"}`;
      const count = (used.get(base) ?? 0) + 1;
      used.set(base, count);
      current = { id: count > 1 ? `${base}-${count}` : base, title: block.text, blocks: [], kinds: [] };
      sections.push(current);
      continue;
    }
    if (!current) {
      current = { id: null, title: null, blocks: [], kinds: [] };
      sections.push(current);
    }
    current.blocks.push(block);
  }
  for (const section of sections) section.kinds = KIND_ORDER.filter((kind) => section.blocks.some((block) => block.type === kind));
  return sections;
}

// Quoted passages are short (literal words of a source or a term under discussion);
// longer spans are left as plain text.
const QUOTED = /“[^“”]{1,240}”/g;

/** Text split around quoted passages (“…”), which lessons highlight. */
export function splitQuoted(text: string): Array<{ text: string; quoted: boolean }> {
  const parts: Array<{ text: string; quoted: boolean }> = [];
  let last = 0;
  for (const match of text.matchAll(QUOTED)) {
    if (match.index > last) parts.push({ text: text.slice(last, match.index), quoted: false });
    parts.push({ text: match[0], quoted: true });
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push({ text: text.slice(last), quoted: false });
  return parts;
}

// A short capitalized label that opens the text or a sentence and ends with a colon
// ("De onde parte: …. Limite: …"), the script followed by every comparison card.
const LABEL = /(?:^|(?<=[.!?”)]\s))([A-ZÀ-Ý][^.:;!?“”()\d]{0,40}?):\s/g;

/**
 * Comparison text written as "Label: content. Label: content." split into its
 * labeled parts, keeping every character of the content. Texts with fewer than
 * two labels come back as a single unlabeled part.
 */
export function splitLabeled(text: string): Array<{ label: string | null; text: string }> {
  const matches = [...text.matchAll(LABEL)];
  if (matches.length < 2) return [{ label: null, text }];
  const parts: Array<{ label: string | null; text: string }> = [];
  if (matches[0].index > 0) parts.push({ label: null, text: text.slice(0, matches[0].index).trim() });
  matches.forEach((match, index) => {
    const end = index + 1 < matches.length ? matches[index + 1].index : text.length;
    parts.push({ label: match[1], text: text.slice(match.index + match[0].length, end).trim() });
  });
  return parts;
}
