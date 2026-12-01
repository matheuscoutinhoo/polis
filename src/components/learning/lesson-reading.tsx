import type { ReactNode } from "react";
import { Icon, type IconName } from "@/components/ui/icon";
import { areaMeta, type Area } from "@/components/ui/topic";
import { cn, formatPartialDate, formatShortDate, plural } from "@/lib/format";
import type { HighlightKind } from "@/modules/learning/reading";
import type { TermKind } from "@/modules/learning/terms";

// Reading frame of a lesson: a header in the topic color, the outline of its
// sections, the related concepts and the closing recap.

const KIND_META: Record<HighlightKind, { label: string; icon: IconName; className: string }> = {
  definition: { label: "Conceito", icon: "book", className: "bg-lilac text-lilac-ink" },
  example: { label: "Exemplo", icon: "lightbulb", className: "bg-mint text-mint-ink" },
  quote: { label: "Citação", icon: "quote", className: "bg-blue text-blue-ink" },
  comparison: { label: "Comparação", icon: "scale", className: "bg-line-soft text-ink" },
  limit: { label: "Limites", icon: "alert", className: "bg-sand text-sand-ink" },
};

function MetaChip({ icon, children, highlight }: { icon: IconName; children: ReactNode; highlight?: boolean }) {
  return (
    <li className={cn("inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-meta", highlight ? "bg-action font-semibold text-white" : "bg-surface text-ink")}>
      <Icon name={icon} size={14} className="flex-none" />
      {children}
    </li>
  );
}

/** Compact review date for the header chips ("21 de nov de 2026"); partial dates stay as written. */
function reviewDate(value: string): string {
  return /^\d{4}-\d{2}-\d{2}$/.test(value) ? formatShortDate(`${value}T12:00:00Z`) : (formatPartialDate(value) ?? value);
}

export function LessonHero({
  area,
  position,
  total,
  title,
  minutes,
  sourceCount,
  reviewedOn,
  objective,
  completed,
}: {
  area: Area;
  position: number;
  total: number;
  title: string;
  minutes: number;
  sourceCount: number;
  reviewedOn: string;
  objective: string;
  completed?: boolean;
}) {
  const meta = areaMeta[area];
  return (
    <header className={cn("relative isolate mt-6 overflow-hidden rounded-panel p-5 md:p-8", meta.bg)}>
      <Icon
        name={meta.icon}
        size={220}
        strokeWidth={1.25}
        className={cn("pointer-events-none absolute -top-10 -right-10 -z-10 opacity-[0.1]", meta.ink)}
      />
      <p className={cn("eyebrow", meta.ink)}>
        {meta.label} · Lição {position} de {total}
      </p>
      <h1 className="mt-2 font-serif text-[2rem] leading-tight font-semibold md:text-[2.5rem] md:leading-[3rem]">{title}</h1>
      <ul className="mt-4 flex flex-wrap gap-2" aria-label="Sobre esta lição">
        <MetaChip icon="clock">{minutes} min de leitura</MetaChip>
        <MetaChip icon="document">{plural(sourceCount, "fonte oficial", "fontes oficiais")}</MetaChip>
        <MetaChip icon="edit">Revisada em {reviewDate(reviewedOn)}</MetaChip>
        {completed ? (
          <MetaChip icon="check" highlight>
            Lição concluída
          </MetaChip>
        ) : null}
      </ul>
      <div className="mt-5 flex items-start gap-3 rounded-card bg-surface p-4 md:p-5">
        <span aria-hidden="true" className={cn("inline-flex h-10 w-10 flex-none items-center justify-center rounded-full", meta.bg, meta.ink)}>
          <Icon name="target" size={20} />
        </span>
        <div className="min-w-0">
          <p className="text-label font-semibold uppercase tracking-wider text-ink-soft">Objetivo da lição</p>
          <p className="mt-1 text-body md:text-lead">{objective}</p>
        </div>
      </div>
    </header>
  );
}

function KindChip({ kind }: { kind: HighlightKind }) {
  const meta = KIND_META[kind];
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-full py-0.5 pr-2 pl-1.5 text-label font-semibold", meta.className)}>
      <Icon name={meta.icon} size={12} className="flex-none" />
      {meta.label}
    </span>
  );
}

/** Sections of the lesson as a short route, with what each one brings (concepts, examples, quotes...). */
export function LessonOutline({ sections }: { sections: Array<{ id: string; title: string; kinds: HighlightKind[] }> }) {
  if (sections.length < 2) return null;
  return (
    <nav aria-label="Nesta lição" className="surface-card mt-8 p-5 md:p-6">
      <p className="flex items-center gap-2 text-label font-semibold uppercase tracking-wider text-ink-soft">
        <Icon name="route" size={16} className="text-action" /> Nesta lição
      </p>
      <ol className="relative mt-3">
        <span aria-hidden="true" className="absolute top-5 bottom-5 left-[11px] w-0.5 rounded-full bg-line" />
        {sections.map((section) => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              className="group relative flex items-start gap-3 rounded-control py-2.5 pr-2 transition-colors hover:bg-paper focus-visible:outline-none focus-visible:shadow-[inset_0_0_0_2px_var(--color-action)]"
            >
              <span aria-hidden="true" className="relative z-10 mt-px flex h-6 w-6 flex-none items-center justify-center rounded-full border-2 border-action bg-surface">
                <span className="h-2 w-2 rounded-full bg-action transition-transform duration-200 group-hover:scale-150" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-semibold leading-6 group-hover:text-action-hover">{section.title}</span>
                {section.kinds.length ? (
                  <span className="mt-1.5 flex flex-wrap gap-1.5">
                    {section.kinds.map((kind) => (
                      <KindChip key={kind} kind={kind} />
                    ))}
                  </span>
                ) : null}
              </span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Key to the marks in the text: concepts and words that open a definition, and literal words of the sources. */
export function ReadingKey({ kinds, quotes }: { kinds: TermKind[]; quotes: boolean }) {
  const concepts = kinds.includes("lesson") || kinds.includes("trail");
  const words = kinds.includes("vocabulary");
  if (!concepts && !words) return null;
  return (
    <div className="mt-6 rounded-card border border-dashed border-line px-4 py-3 md:px-5">
      <p className="flex items-center gap-2 text-label font-semibold uppercase tracking-wider text-ink-soft">
        <Icon name="info" size={16} className="text-action" /> Destaques do texto
      </p>
      <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1.5 text-meta text-ink-soft">
        {concepts ? (
          <li>
            <span className="lesson-term-mark lesson-term-concept pointer-events-none font-semibold text-ink">conceito</span>: explicação de um conceito da trilha
          </li>
        ) : null}
        {words ? (
          <li>
            <span className="lesson-term-mark lesson-term-word pointer-events-none font-semibold text-ink">palavra</span>: definição simples
          </li>
        ) : null}
        {quotes ? (
          <li>
            <q className="lesson-q font-semibold text-ink">trecho</q>: palavras literais das fontes
          </li>
        ) : null}
      </ul>
      <p className="mt-1.5 text-meta text-ink-soft">Toque ou clique em um conceito ou em uma palavra destacada para abrir a definição.</p>
    </div>
  );
}

export function RelatedConcepts({ concepts }: { concepts: Array<{ term: string; explanation: string }> }) {
  return (
    <section aria-labelledby="conceitos" className="mt-14">
      <div className="flex items-center gap-3">
        <span aria-hidden="true" className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-full bg-lilac text-lilac-ink">
          <Icon name="lightbulb" size={20} />
        </span>
        <h2 id="conceitos" className="text-h3 font-semibold">
          Conceitos relacionados
        </h2>
      </div>
      <dl className="mt-4 grid gap-3 sm:grid-cols-2">
        {concepts.map((concept) => (
          <div key={concept.term} className="rounded-card border border-line bg-surface p-4">
            <dt className="flex items-center gap-2 font-semibold text-lilac-ink">
              <span aria-hidden="true" className="h-2 w-2 flex-none rounded-full bg-lilac-ink" />
              {concept.term}
            </dt>
            <dd className="mt-1.5 text-meta text-ink">{concept.explanation}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** End of the reading: what the lesson covered and the action that records it. */
export function LessonRecap({ titles, children }: { titles: string[]; children: ReactNode }) {
  return (
    <section aria-labelledby="fim-da-leitura" className="relative isolate mt-12 overflow-hidden rounded-panel bg-mint p-5 md:p-7">
      <Icon name="check" size={200} strokeWidth={1.25} className="pointer-events-none absolute -right-10 -bottom-14 -z-10 text-mint-ink opacity-[0.08]" />
      <div className="flex items-center gap-3">
        <span aria-hidden="true" className="inline-flex h-11 w-11 flex-none items-center justify-center rounded-full bg-surface text-action">
          <Icon name="flag" size={20} />
        </span>
        <div>
          <p className="eyebrow">Fim da leitura</p>
          <h2 id="fim-da-leitura" className="text-h3 font-semibold">
            Terminou a leitura?
          </h2>
        </div>
      </div>
      {titles.length ? (
        <>
          <p className="mt-5 text-label font-semibold uppercase tracking-wider text-ink-soft">Recapitulando</p>
          <ul className="mt-2 grid gap-2 sm:grid-cols-2">
            {titles.map((title) => (
              <li key={title} className="flex items-start gap-2.5 rounded-card bg-surface p-3 text-meta font-semibold">
                <span aria-hidden="true" className="mt-px inline-flex h-5 w-5 flex-none items-center justify-center rounded-full bg-action text-white">
                  <Icon name="check" size={12} strokeWidth={2.5} />
                </span>
                {title}
              </li>
            ))}
          </ul>
        </>
      ) : null}
      <p className="mt-5 text-meta text-ink-soft">Registrar a leitura e acertar a verificação concluem a lição. Os pontos são dados uma única vez por atividade.</p>
      <div className="mt-4">{children}</div>
    </section>
  );
}
