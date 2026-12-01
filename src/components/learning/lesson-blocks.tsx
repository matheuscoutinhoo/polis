import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { LessonTerms } from "@/components/learning/lesson-terms";
import { ArgumentComparison } from "@/components/polis/argument-comparison";
import { CitationLinks } from "@/components/polis/evidence-block";
import { Icon, type IconName } from "@/components/ui/icon";
import { cn } from "@/lib/format";
import type { PreparedBlock, PreparedSection, PreparedText, TermKind, TermView, TextPart } from "@/modules/learning/terms";

type BlockProps = { numbers: Map<string, number>; sourceTitles: Map<string, string> };

/** Source title for a quote caption, without a trailing article the locator already gives ("… · Art. 18" + "art. 18, caput"). */
function captionTitle(title: string | undefined, locator: string): string | null {
  if (!title) return null;
  const article = /^art\.?\s*(\d+)/i.exec(locator.trim())?.[1];
  return article ? title.replace(new RegExp(`\\s*·\\s*Art\\.?\\s*${article}º?\\s*$`, "i"), "") : title;
}

const TERM_KIND: Record<TermKind, { label: string; icon: IconName; className: string }> = {
  lesson: { label: "Conceito desta lição", icon: "book", className: "text-lilac-ink" },
  trail: { label: "Conceito da trilha", icon: "route", className: "text-lilac-ink" },
  vocabulary: { label: "Vocabulário", icon: "lightbulb", className: "text-blue-ink" },
};

/**
 * A highlighted term: the word opens its definition in a native popover (top
 * layer, light dismiss and Esc). The word stays an inline span, so a term of
 * several words wraps with the line; LessonTerms gives it the button behavior
 * (click, Enter, Space). On small screens the definition opens as a sheet at
 * the bottom; on wider ones, next to the word.
 */
function Term({ text, id, view }: { text: string; id: string; view: TermView }) {
  const meta = TERM_KIND[view.kind];
  const word = view.kind === "vocabulary";
  return (
    <>
      <span
        role="button"
        tabIndex={0}
        aria-haspopup="dialog"
        aria-expanded="false"
        aria-controls={id}
        data-term={id}
        className={cn("lesson-term-mark", word ? "lesson-term-word" : "lesson-term-concept")}
        style={{ anchorName: `--${id}` }}
      >
        {text}
      </span>
      <span id={id} popover="auto" role="dialog" aria-labelledby={`${id}-nome`} className="term-pop" style={{ positionAnchor: `--${id}` }}>
        <span className="flex items-center justify-between gap-3">
          <span className={cn("flex items-center gap-1.5 text-label font-semibold uppercase tracking-wider", meta.className)}>
            <Icon name={meta.icon} size={14} />
            {meta.label}
          </span>
          <button type="button" popoverTarget={id} popoverTargetAction="hide" className="term-pop-close" aria-label="Fechar definição">
            <Icon name="close" size={16} />
          </button>
        </span>
        <span id={`${id}-nome`} className={cn("mt-1 block font-serif text-h3 font-semibold", word ? "text-blue-ink" : "text-lilac-ink")}>
          {view.term}
        </span>
        <span className="mt-2 block text-body text-ink">{view.definition}</span>
        {view.lesson ? (
          <Link href={view.lesson.href} className="text-link mt-3 flex items-center gap-1.5 text-meta font-semibold">
            <span>Explicado na lição “{view.lesson.title}”</span>
            <Icon name="arrowRight" size={14} className="flex-none" />
          </Link>
        ) : null}
        {word ? (
          <span className="mt-3 block border-t border-line-soft pt-2 text-label text-ink-soft">
            Definição simples, escrita pela Polis para apoiar a leitura. Não substitui as fontes da lição.
          </span>
        ) : null}
      </span>
    </>
  );
}

/** Lesson text with quoted passages (words of a source or terms under discussion) and highlighted terms marked. */
export function RichText({ parts }: { parts: TextPart[] }) {
  return (
    <>
      {parts.map((part, index) =>
        part.quote ? (
          <q key={index} className="lesson-q">
            {part.text}
          </q>
        ) : part.term ? (
          <Term key={index} text={part.text} id={part.term.id} view={part.term.view} />
        ) : (
          <Fragment key={index}>{part.text}</Fragment>
        ),
      )}
    </>
  );
}

/**
 * Comparison card text that follows a script ("De onde parte: …. Limite: …")
 * shown as labeled rows; other texts stay a paragraph.
 */
function LabeledText({ text, citations }: { text: PreparedText; citations: ReactNode }) {
  if ("parts" in text) {
    return (
      <p>
        <RichText parts={text.parts} />
        {citations}
      </p>
    );
  }
  return (
    <>
      {text.opening ? (
        <p className="mb-3">
          <RichText parts={text.opening} />
        </p>
      ) : null}
      <dl className="flex flex-col gap-3">
        {text.rows.map((row, index) => (
          <div key={index} className="border-l-2 border-line pl-3">
            <dt className="text-label font-semibold uppercase tracking-wider text-ink-soft">{row.label}</dt>
            <dd className={/^[a-zà-ÿ]/.test(row.parts[0]?.text ?? "") ? "mt-0.5 first-letter:uppercase" : "mt-0.5"}>
              <RichText parts={row.parts} />
              {index === text.rows.length - 1 ? citations : null}
            </dd>
          </div>
        ))}
      </dl>
    </>
  );
}

function Label({ icon, children, className }: { icon: IconName; children: ReactNode; className: string }) {
  return (
    <p className={`flex items-center gap-2.5 text-label font-semibold uppercase tracking-wider ${className}`}>
      <span aria-hidden="true" className="inline-flex h-8 w-8 flex-none items-center justify-center rounded-full bg-surface">
        <Icon name={icon} size={16} />
      </span>
      {children}
    </p>
  );
}

function Block({ prepared, numbers, sourceTitles }: BlockProps & { prepared: PreparedBlock }) {
  switch (prepared.type) {
    case "paragraph":
      return (
        <p className="mt-5">
          <RichText parts={prepared.parts} />
          <CitationLinks keys={prepared.block.sources} numbers={numbers} />
        </p>
      );
    case "definition":
      return (
        <div className="mt-7 rounded-panel bg-lilac p-5 md:p-6">
          <Label icon="book" className="text-lilac-ink">
            Conceito
          </Label>
          <p className="mt-3 font-serif text-h3 font-semibold">{prepared.block.term}</p>
          <p className="mt-2 text-lead">
            <RichText parts={prepared.parts} />
            <CitationLinks keys={prepared.block.sources} numbers={numbers} />
          </p>
        </div>
      );
    case "example":
      return (
        <aside className="relative isolate mt-8 overflow-hidden rounded-panel bg-mint p-5 md:p-7" aria-label={`Exemplo: ${prepared.block.title}`}>
          <Icon name="lightbulb" size={160} strokeWidth={1.25} className="pointer-events-none absolute -right-8 -bottom-10 -z-10 text-mint-ink opacity-[0.09]" />
          <Label icon="lightbulb" className="text-mint-ink">
            Na prática
          </Label>
          <p className="mt-3 font-serif text-h3 font-semibold">{prepared.block.title}</p>
          <p className="mt-2 text-lead md:text-reading">
            <RichText parts={prepared.parts} />
            <CitationLinks keys={prepared.block.sources} numbers={numbers} />
          </p>
        </aside>
      );
    case "quote": {
      const { block } = prepared;
      const title = captionTitle(sourceTitles.get(block.sourceKey), block.locator);
      return (
        <figure className="relative mt-8 overflow-hidden rounded-panel border border-line bg-surface px-5 pt-12 pb-5 md:px-8 md:pt-14 md:pb-7">
          <span aria-hidden="true" className="pointer-events-none absolute top-0 left-4 font-serif text-[5.5rem] leading-[1.1] text-blue-ink opacity-25 md:left-7">
            “
          </span>
          <blockquote className="font-serif text-lead italic md:text-[1.3125rem] md:leading-[2.125rem]">{block.text}</blockquote>
          <figcaption className="mt-4 flex items-start gap-2 border-t border-line-soft pt-3 text-meta text-ink-soft">
            <Icon name="document" size={16} className="mt-0.5 flex-none text-blue-ink" />
            <span>
              {title ? <span className="font-semibold text-ink">{title} · </span> : null}
              {block.locator}
              <CitationLinks keys={[block.sourceKey]} numbers={numbers} />
            </span>
          </figcaption>
        </figure>
      );
    }
    case "comparison": {
      const { block } = prepared;
      return (
        <div className="text-body">
          <ArgumentComparison
            title={block.title}
            intro={prepared.intro ? <RichText parts={prepared.intro} /> : undefined}
            orderNote={block.orderNote}
            items={block.items.map((item, index) => ({
              // Numeric labels only count the cards; the order note already explains the order.
              label: /^\d+$/.test(item.label.trim()) ? "" : item.label,
              heading: item.heading,
              body: <LabeledText text={prepared.items[index]} citations={<CitationLinks keys={item.sources} numbers={numbers} />} />,
            }))}
          />
        </div>
      );
    }
    case "limit":
      return (
        <aside className="mt-8 rounded-panel bg-sand p-5 md:p-6" aria-label={prepared.block.title}>
          <Label icon="alert" className="text-sand-ink">
            {prepared.block.title}
          </Label>
          <p className="mt-4 rounded-card bg-surface p-4 text-body md:p-5">
            <RichText parts={prepared.parts} />
          </p>
        </aside>
      );
    default:
      return null;
  }
}

/**
 * Renders the prepared lesson (structured blocks, no HTML from the database) as
 * a reading path: each heading opens a section with a station on a rail. The
 * stations and the rail fill in as the person reads (see ReadingProgress).
 */
export function LessonBlocks({
  sections,
  numbers,
  sourceTitles = new Map(),
  id,
}: {
  sections: PreparedSection[];
  numbers: Map<string, number>;
  sourceTitles?: Map<string, string>;
  id?: string;
}) {
  return (
    <div id={id} className="relative mt-10 md:pl-14">
      <LessonTerms />
      {sections.length > 1 ? (
        <span aria-hidden="true" className="absolute top-4 bottom-2 left-[15px] hidden w-0.5 overflow-hidden rounded-full bg-line md:block">
          <span className="lesson-rail-fill block h-full w-full rounded-full bg-action" />
        </span>
      ) : null}
      {sections.map((section, index) => (
        <section key={section.id ?? `abertura-${index}`} data-lesson-section="" aria-labelledby={section.id ?? undefined} className="reading mt-14 first-of-type:mt-0">
          {section.title ? (
            <h2 id={section.id ?? undefined} className="lesson-section-heading relative flex scroll-mt-32 items-start gap-3 font-serif text-[1.5rem] leading-[2rem] font-semibold md:scroll-mt-28 md:text-h2">
              <span
                aria-hidden="true"
                className="lesson-station relative z-10 mt-0.5 inline-flex h-7 w-7 flex-none items-center justify-center rounded-full md:absolute md:top-px md:-left-14 md:mt-0 md:h-8 md:w-8"
              >
                <Icon name="check" size={15} strokeWidth={2.5} />
              </span>
              <span>{section.title}</span>
            </h2>
          ) : null}
          {section.blocks.map((block, blockIndex) => (
            <Block key={blockIndex} prepared={block} numbers={numbers} sourceTitles={sourceTitles} />
          ))}
        </section>
      ))}
    </div>
  );
}
