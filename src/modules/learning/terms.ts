import type { LessonBlock } from "./content";
import { CONCEPT_ALIASES, VOCABULARY, type VocabularyEntry } from "./glossary";
import { lessonSections, splitLabeled, splitQuoted, type HighlightKind } from "./reading";

// Highlighted terms in lesson text. A word opens a short definition:
// - "lesson": a concept of the lesson being read (its related concepts and
//   definition boxes), marked once per section;
// - "trail": a concept explained in another lesson, with a link to it, marked
//   once per lesson;
// - "vocabulary": an uncommon word from the editorial vocabulary (glossary.ts),
//   marked once per lesson.
// Concepts with an author's qualifier, explained for "this lesson", named by a
// word common to many lessons or meaning something else elsewhere stay in their
// own lesson. Quoted passages (words of a source) are never annotated, and a
// term is not marked inside the section whose heading already names it. The
// text itself is never changed: annotation only splits it into parts.

export type TermKind = "lesson" | "trail" | "vocabulary";

export type TermView = {
  kind: TermKind;
  term: string;
  definition: string;
  /** Lesson that explains the concept (concepts of other lessons). */
  lesson?: { title: string; href: string };
};

export type TextPart = { text: string; quote?: boolean; term?: { id: string; view: TermView } };

export type LibraryLesson = {
  href: string;
  title: string;
  content: { intro: string; blocks: LessonBlock[]; relatedConcepts: Array<{ term: string; explanation: string }> };
};

type Form = { key: string; size: number; exact: string | null };
type Entry = { id: string; view: TermView; exact: string | null };
type Concept = { id: string; term: string; definition: string; forms: Form[] };

export type TermLibrary = {
  /** Concepts of each lesson, by lesson address. */
  concepts: Map<string, Concept[]>;
  /** Concepts usable in other lessons (the first lesson that explains them wins), then the vocabulary. */
  shared: Map<string, Entry>;
  vocabulary: Map<string, Entry>;
  maxSize: number;
};

/** A single word used in more other lessons than this is too common to be marked outside the lesson that defines it. */
const SHARED_MAX_LESSONS = 8;
const MIN_FORM_LENGTH = 3;

const WORD = /[\p{L}\p{N}]+(?:[-‐’'+][\p{L}\p{N}]+)*/gu;
const FUNCTION_WORDS = new Set("a o as os de da do das dos e em na no nas nos para por com à ao aos às um uma sem sob entre".split(" "));

type Token = { value: string; start: number; end: number };

function tokenize(text: string): Token[] {
  return [...text.matchAll(WORD)].map((m) => ({ value: m[0], start: m.index, end: m.index + m[0].length }));
}

const lower = (value: string) => value.toLocaleLowerCase("pt-BR");
const isAcronym = (value: string) => /^[\p{Lu}\p{N}-]+$/u.test(value) && /\p{Lu}/u.test(value);

/** Simple Portuguese plurals of a word (enough to recognize the term, not a full inflection). */
function pluralForms(word: string): string[] {
  if (/ão$/i.test(word)) return ["ões", "ãos", "ães"].map((end) => word.slice(0, -2) + end);
  if (/[aeiouáéíóúâêôãõ]$/i.test(word)) return [`${word}s`];
  if (/m$/i.test(word)) return [`${word.slice(0, -1)}ns`];
  if (/[rz]$/i.test(word)) return [`${word}es`];
  if (/al$/i.test(word)) return [`${word.slice(0, -2)}ais`];
  if (/el$/i.test(word)) return [`${word.slice(0, -2)}éis`, `${word.slice(0, -2)}eis`];
  if (/ol$/i.test(word)) return [`${word.slice(0, -2)}óis`];
  if (/ul$/i.test(word)) return [`${word.slice(0, -2)}uis`];
  if (/il$/i.test(word)) return [`${word.slice(0, -2)}is`];
  if (/[nt]$/i.test(word)) return [`${word}s`];
  return [];
}

function pluralPhrase(phrase: string): string | null {
  const words = phrase.split(/\s+/);
  let changed = false;
  const plural = words.map((word) => {
    if (FUNCTION_WORDS.has(lower(word)) || /\d/.test(word)) return word;
    const [first] = pluralForms(word);
    if (!first) return word;
    changed = true;
    return first;
  });
  return changed ? plural.join(" ") : null;
}

function toForm(raw: string, caseSensitive: boolean): Form | null {
  const tokens = tokenize(raw);
  if (!tokens.length) return null;
  const joined = tokens.map((t) => t.value).join(" ");
  if (joined.length < MIN_FORM_LENGTH) return null;
  return { key: lower(joined), size: tokens.length, exact: caseSensitive ? joined : null };
}

/** Match forms of a written form: acronyms keep their capitals; other forms also match simple plurals. */
function expandForms(raws: string[], caseSensitive = false): Form[] {
  const forms = new Map<string, Form>();
  const add = (raw: string, exact: boolean) => {
    const form = toForm(raw, exact);
    if (form && !forms.has(form.key)) forms.set(form.key, form);
  };
  for (const raw of raws) {
    const exact = caseSensitive || isAcronym(raw.replace(/\s+/g, ""));
    add(raw, exact);
    if (exact) continue;
    const words = raw.trim().split(/\s+/);
    if (words.length === 1) for (const plural of pluralForms(raw.trim())) add(plural, false);
    else {
      const plural = pluralPhrase(raw.trim());
      if (plural) add(plural, false);
    }
  }
  return [...forms.values()];
}

/**
 * How a concept heading is written in the text. Qualifiers ("Comunismo, no
 * pensamento de Marx", "Partido (definição associada a Burke)") give the base
 * word but keep the concept inside its own lesson; acronyms and translations
 * in parentheses become extra forms; the sides of a pair ("Saquaremas e
 * luzias") are returned apart, since a lone side is often a common word.
 */
export function conceptForms(term: string): { forms: string[]; sides: string[]; qualified: boolean } {
  let qualified = false;
  const extra: string[] = [];
  let base = term.replace(/\s*\(([^)]*)\)/g, (_, inner: string) => {
    const value = inner.trim();
    if (/^(?=.*\p{Lu})[\p{Lu}\d-]{3,8}$/u.test(value)) extra.push(value);
    else if (/^[a-z][a-z\s-]*$/i.test(value) && !/\b(segundo|definição|em|no|na)\b/i.test(value)) extra.push(value);
    else qualified = true;
    return "";
  });
  const comma = base.indexOf(",");
  if (comma > 0) {
    qualified = true;
    base = base.slice(0, comma);
  }
  base = base.trim();
  const forms = [base, ...extra];
  const sides: string[] = [];
  const pair = base.split(/\s+e\s+/);
  if (pair.length === 2) {
    const [left, right] = pair.map((side) => side.trim());
    if (left.split(/\s+/).length === right.split(/\s+/).length) sides.push(left, right);
  }
  return { forms: forms.filter((f) => f.length >= MIN_FORM_LENGTH), sides: sides.filter((f) => f.length >= MIN_FORM_LENGTH), qualified };
}

function textUnits(content: LibraryLesson["content"]): string[] {
  const units = [content.intro];
  for (const block of content.blocks) {
    if (block.type === "paragraph" || block.type === "definition" || block.type === "example" || block.type === "limit") units.push(block.text);
    if (block.type === "comparison") units.push(block.intro ?? "", ...block.items.map((item) => item.text));
  }
  return units;
}

const LOCAL_WORDING = /\b(nest[ae]|dest[ae])\s+(lição|módulo)\b/i;

// Words that name a concept in one lesson but mean something else elsewhere
// ("centro" of a city, the "federação" of anarchist unions, "hegemonias" in
// Dahl): they are marked only inside the lesson that defines them.
const AMBIGUOUS = new Set(
  [
    "centro",
    "reforma",
    "projeção",
    "sobras",
    "destaque",
    "variável",
    "redutor",
    "reclamação",
    "imunidade",
    "sanção",
    "veto",
    "referendo",
    "hegemonia",
    "federação",
    "confederação",
    "descentralização",
    "ideologia",
    "autonomia",
    "organização social",
    "fase de transição",
    "estágio superior",
    "condições objetivas",
  ].map(lower),
);

/** Builds the index once for all published lessons, in editorial order. */
export function buildTermLibrary(lessons: LibraryLesson[], vocabulary: VocabularyEntry[] = VOCABULARY): TermLibrary {
  // In how many lessons each single word appears: widespread words stay inside their own lesson.
  const lessonsWith = new Map<string, Set<string>>();
  for (const lesson of lessons) {
    for (const unit of textUnits(lesson.content)) {
      for (const token of tokenize(unit)) {
        const key = lower(token.value);
        let set = lessonsWith.get(key);
        if (!set) lessonsWith.set(key, (set = new Set()));
        set.add(lesson.href);
      }
    }
  }

  const library: TermLibrary = { concepts: new Map(), shared: new Map(), vocabulary: new Map(), maxSize: 1 };
  lessons.forEach((lesson, lessonIndex) => {
    const merged = new Map<string, { term: string; definition: string }>();
    for (const concept of lesson.content.relatedConcepts) merged.set(lower(concept.term.trim()), { term: concept.term.trim(), definition: concept.explanation });
    for (const block of lesson.content.blocks) {
      if (block.type === "definition" && !merged.has(lower(block.term.trim()))) merged.set(lower(block.term.trim()), { term: block.term.trim(), definition: block.text });
    }
    const concepts: Concept[] = [];
    [...merged.values()].forEach(({ term, definition }, conceptIndex) => {
      const written = conceptForms(term);
      const forms = expandForms([...written.forms, ...(CONCEPT_ALIASES[term] ?? [])]);
      const sides = expandForms(written.sides);
      if (!forms.length) return;
      const concept: Concept = { id: `c${lessonIndex}-${conceptIndex}`, term, definition, forms: [...forms, ...sides] };
      concepts.push(concept);
      library.maxSize = Math.max(library.maxSize, ...concept.forms.map((f) => f.size));
      // Qualified concepts, explanations written for "this lesson" and ambiguous words stay inside it.
      if (written.qualified || LOCAL_WORDING.test(definition) || forms.some((form) => AMBIGUOUS.has(form.key))) return;
      // A single word is shared only if few other lessons use it (any of its forms).
      const elsewhere = new Set(forms.filter((f) => f.size === 1).flatMap((f) => [...(lessonsWith.get(f.key) ?? [])]));
      elsewhere.delete(lesson.href);
      const shareable = [...forms, ...sides.filter((f) => f.size > 1)].filter((form) => form.size > 1 || elsewhere.size <= SHARED_MAX_LESSONS);
      for (const form of shareable) {
        if (library.shared.has(form.key)) continue;
        library.shared.set(form.key, { id: concept.id, view: { kind: "trail", term, definition, lesson: { title: lesson.title, href: lesson.href } }, exact: form.exact });
      }
    });
    library.concepts.set(lesson.href, concepts);
  });

  vocabulary.forEach((entry, index) => {
    for (const form of expandForms(entry.forms, entry.caseSensitive)) {
      library.maxSize = Math.max(library.maxSize, form.size);
      const value = { id: `v${index}`, view: { kind: "vocabulary" as const, term: entry.term, definition: entry.definition }, exact: form.exact };
      if (!library.vocabulary.has(form.key)) library.vocabulary.set(form.key, value);
      if (!library.shared.has(form.key)) library.shared.set(form.key, value);
    }
  });
  return library;
}

type Match = { start: number; end: number; entry: Entry; scope: "section" | "lesson" };

class Annotator {
  private readonly own = new Map<string, Entry>();
  private readonly shared: Map<string, Entry>;
  private readonly seenInLesson = new Set<string>();
  private seenInSection = new Set<string>();
  private namedByHeading = new Set<string>();
  private readonly namedByTitle: Set<string>;
  private counter = 0;
  count = 0;
  quoted = false;
  readonly kinds = new Set<TermKind>();

  constructor(
    private readonly library: TermLibrary | null,
    lesson: { href?: string; title?: string; vocabularyOnly?: boolean },
    private readonly idPrefix: string,
  ) {
    if (!library) {
      this.shared = new Map();
    } else if (lesson.vocabularyOnly) {
      this.shared = library.vocabulary;
    } else {
      this.shared = library.shared;
      for (const concept of library.concepts.get(lesson.href ?? "") ?? []) {
        for (const form of concept.forms) {
          if (!this.own.has(form.key)) this.own.set(form.key, { id: concept.id, view: { kind: "lesson", term: concept.term, definition: concept.definition }, exact: form.exact });
        }
      }
    }
    this.namedByTitle = this.entriesIn(lesson.title ?? "");
  }

  private lookup(tokens: Token[], from: number, text: string): Match | null {
    const max = Math.min(this.library?.maxSize ?? 1, tokens.length - from);
    let key = "";
    let exact = "";
    const candidates: Array<{ size: number; key: string; exact: string }> = [];
    for (let size = 1; size <= max; size++) {
      const token = tokens[from + size - 1];
      if (size > 1) {
        const gap = text.slice(tokens[from + size - 2].end, token.start);
        if (!/^\s+$/.test(gap)) break;
      }
      key = size === 1 ? lower(token.value) : `${key} ${lower(token.value)}`;
      exact = size === 1 ? token.value : `${exact} ${token.value}`;
      candidates.push({ size, key, exact });
    }
    for (const candidate of candidates.reverse()) {
      for (const [map, scope] of [
        [this.own, "section"],
        [this.shared, "lesson"],
      ] as const) {
        const entry = map.get(candidate.key);
        if (!entry || (entry.exact !== null && entry.exact !== candidate.exact)) continue;
        return { start: tokens[from].start, end: tokens[from + candidate.size - 1].end, entry, scope };
      }
    }
    return null;
  }

  private entriesIn(text: string): Set<string> {
    const ids = new Set<string>();
    const tokens = tokenize(text);
    for (let i = 0; i < tokens.length; i++) {
      const match = this.lookup(tokens, i, text);
      if (match) ids.add(match.entry.id);
    }
    return ids;
  }

  startSection(heading: string | null) {
    this.seenInSection = new Set();
    this.namedByHeading = this.entriesIn(heading ?? "");
  }

  private scan(text: string, skip: Set<string>, avoidStart: boolean): TextPart[] {
    const parts: TextPart[] = [];
    const tokens = tokenize(text);
    let last = 0;
    for (let i = 0; i < tokens.length; i++) {
      const match = this.lookup(tokens, i, text);
      if (!match) continue;
      const { entry, scope } = match;
      const seen = scope === "section" ? this.seenInSection : this.seenInLesson;
      const blocked =
        seen.has(entry.id) ||
        skip.has(entry.id) ||
        this.namedByHeading.has(entry.id) ||
        (entry.view.kind !== "lesson" && this.namedByTitle.has(entry.id)) ||
        (avoidStart && match.start === 0);
      // The words of a term are consumed even when it is not marked, so a shorter term inside it is not marked instead.
      while (i + 1 < tokens.length && tokens[i + 1].start < match.end) i++;
      if (blocked) continue;
      seen.add(entry.id);
      if (match.start > last) parts.push({ text: text.slice(last, match.start) });
      parts.push({ text: text.slice(match.start, match.end), term: { id: `${this.idPrefix}-${++this.counter}`, view: entry.view } });
      this.count++;
      this.kinds.add(entry.view.kind);
      last = match.end;
    }
    if (last < text.length) parts.push({ text: text.slice(last) });
    return parts;
  }

  /** Text split into plain text, quoted passages and marked terms. */
  annotate(text: string, options: { skip?: Set<string>; avoidStart?: boolean } = {}): TextPart[] {
    const parts: TextPart[] = [];
    let first = true;
    for (const piece of splitQuoted(text)) {
      if (piece.quoted) {
        parts.push({ text: piece.text, quote: true });
        this.quoted = true;
      } else parts.push(...this.scan(piece.text, options.skip ?? new Set(), Boolean(options.avoidStart) && first));
      first = false;
    }
    return parts;
  }

  /** Entries named by a definition box title, so the box does not mark its own term. */
  named(term: string): Set<string> {
    return this.entriesIn(term);
  }
}

type Block<T extends LessonBlock["type"]> = Extract<LessonBlock, { type: T }>;

export type PreparedText = { parts: TextPart[] } | { opening: TextPart[] | null; rows: Array<{ label: string; parts: TextPart[] }> };

export type PreparedBlock =
  | { type: "paragraph"; block: Block<"paragraph">; parts: TextPart[] }
  | { type: "definition"; block: Block<"definition">; parts: TextPart[] }
  | { type: "example"; block: Block<"example">; parts: TextPart[] }
  | { type: "limit"; block: Block<"limit">; parts: TextPart[] }
  | { type: "quote"; block: Block<"quote"> }
  | { type: "comparison"; block: Block<"comparison">; intro: TextPart[] | null; items: PreparedText[] };

export type PreparedSection = { id: string | null; title: string | null; kinds: HighlightKind[]; blocks: PreparedBlock[] };

export type LessonReading = { intro: TextPart[]; sections: PreparedSection[]; termCount: number; termKinds: TermKind[]; hasQuotes: boolean };

/** Comparison card text: labeled rows ("De onde parte: …") when the card follows the script, else one paragraph. */
function prepareLabeled(text: string, annotate: (value: string) => TextPart[]): PreparedText {
  const parts = splitLabeled(text);
  if (parts.length === 1) return { parts: annotate(text) };
  const [first, ...rest] = parts;
  const opening = first.label ? null : annotate(first.text);
  const rows = (first.label ? parts : rest).map((row) => ({ label: row.label ?? "", parts: annotate(row.text) }));
  return { opening, rows };
}

/**
 * Lesson text ready to render, in reading order: the intro and each section's
 * blocks split into parts with the marked terms. Without a library, only the
 * quoted passages are marked.
 */
export function prepareLessonReading(
  content: { intro: string; blocks: LessonBlock[] },
  options: { library?: TermLibrary | null; lessonHref?: string; lessonTitle?: string; vocabularyOnly?: boolean; idPrefix?: string } = {},
): LessonReading {
  const annotator = new Annotator(
    options.library ?? null,
    { href: options.lessonHref, title: options.lessonTitle, vocabularyOnly: options.vocabularyOnly },
    options.idPrefix ?? "termo",
  );
  const sections = lessonSections(content.blocks);
  annotator.startSection(sections[0]?.title ?? null);
  // The opening paragraph starts with a drop cap: its first word stays plain.
  const intro = annotator.annotate(content.intro, { avoidStart: true });
  const prepared = sections.map((section, index): PreparedSection => {
    if (index > 0) annotator.startSection(section.title);
    const annotate = (text: string) => annotator.annotate(text);
    // Headings open sections (lessonSections) and never reach this point.
    const blocks = section.blocks.flatMap((block): PreparedBlock[] => {
      switch (block.type) {
        case "paragraph":
          return [{ type: "paragraph", block, parts: annotate(block.text) }];
        case "definition":
          return [{ type: "definition", block, parts: annotator.annotate(block.text, { skip: annotator.named(block.term) }) }];
        case "example":
          return [{ type: "example", block, parts: annotate(block.text) }];
        case "limit":
          return [{ type: "limit", block, parts: annotate(block.text) }];
        case "quote":
          return [{ type: "quote", block }];
        case "comparison":
          return [
            {
              type: "comparison",
              block,
              intro: block.intro ? annotate(block.intro) : null,
              items: block.items.map((item) => prepareLabeled(item.text, annotate)),
            },
          ];
        default:
          return [];
      }
    });
    return { id: section.id, title: section.title, kinds: section.kinds, blocks };
  });
  return { intro, sections: prepared, termCount: annotator.count, termKinds: [...annotator.kinds], hasQuotes: annotator.quoted };
}
