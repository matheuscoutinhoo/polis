import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { Icon, type IconName } from "@/components/ui/icon";
import { cn, formatPartialDate } from "@/lib/format";
import type { LegalRef, ProcessStep, ProcessView } from "@/modules/events/procedure";
import { StageTrack } from "./stage-track";

/** Catalog passages cited by the rules, by "key|locator". */
export type LegalPassages = Map<string, { title: string; url: string; publisher: string; text: string }>;

type Cite = (keys: string[]) => ReactNode;
type Status = { label: string; description: string; asOf: string; sources: string[] };

const isConstitution = (key: string) => key.startsWith("cf88-art");

function joinList(items: string[]): string {
  return items.length <= 1 ? (items[0] ?? "") : `${items.slice(0, -1).join(", ")} e ${items[items.length - 1]}`;
}

/** Legal basis of a rule: a short summary that opens the cited passages and links to the official sources. */
function LegalBasis({ refs, passages, className }: { refs: LegalRef[]; passages: LegalPassages; className?: string }) {
  const seen = new Set<string>();
  const items = refs.flatMap((ref) => {
    const id = `${ref.key}|${ref.locator}`;
    const passage = passages.get(id);
    if (!passage || seen.has(id)) return [];
    seen.add(id);
    return [{ id, ref, passage }];
  });
  if (!items.length) return null;
  const articles = [...new Set(items.filter((i) => isConstitution(i.ref.key)).map((i) => Number(i.ref.key.slice("cf88-art".length))))].sort((a, b) => a - b);
  const others = [...new Set(items.filter((i) => !isConstitution(i.ref.key)).map((i) => i.passage.publisher))];
  const summary = [articles.length ? `Constituição, ${articles.length === 1 ? "art." : "arts."} ${joinList(articles.map(String))}` : null, ...others].filter(Boolean).join(" · ");
  return (
    <details className={cn("mt-3", className)}>
      <summary className="details-summary inline-flex max-w-full items-start gap-1.5 text-meta font-semibold text-action hover:text-action-hover">
        <Icon name="scale" size={16} className="mt-0.5 flex-none" />
        <span>Base: {summary}</span>
        <Icon name="chevronDown" size={14} className="details-chevron mt-1 flex-none" />
      </summary>
      <ul className="mt-2 flex flex-col gap-2">
        {items.map(({ id, ref, passage }) => (
          <li key={id} className="rounded-control border border-line-soft bg-surface p-3 text-meta">
            <p className="font-semibold text-ink">{isConstitution(ref.key) ? `Constituição Federal, ${ref.locator}` : `${passage.publisher} · ${passage.title}`}</p>
            <blockquote className="mt-1 border-l-2 border-line pl-3 text-ink-soft">{passage.text}</blockquote>
            <a href={passage.url} target="_blank" rel="noopener noreferrer" className="text-link mt-2 inline-flex items-center gap-1">
              Abrir na fonte oficial <Icon name="external" size={14} />
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}

function StepDate({ step }: { step: ProcessStep }) {
  if (!step.date) return null;
  // The icon marks the date on small screens, where it sits above the step; beside the rail, the column already says it.
  return (
    <span className="inline-flex items-center gap-1.5 font-semibold text-ink">
      <Icon name="event" size={16} className="flex-none text-action sm:hidden" />
      {step.dateKind === "until" ? `Até ${formatPartialDate(step.date)}` : formatPartialDate(step.date)}
    </span>
  );
}

const OVERDUE = "Esta data já passou desde a última atualização da análise, que ainda não registra se a etapa ocorreu.";

function Branches({ branches, onSurface }: { branches: ProcessStep["branches"]; onSurface: boolean }) {
  if (!branches.length) return null;
  return (
    <ul className="mt-3 flex flex-col gap-2" aria-label="Desfechos possíveis">
      {branches.map((branch) => (
        <li key={branch.when} className={cn("flex gap-2 rounded-control p-3 text-meta", onSurface ? "bg-paper" : "bg-surface")}>
          <Icon name="arrowRight" size={14} className="mt-1 flex-none text-action" />
          <span>
            <span className="font-semibold text-ink">{branch.when}:</span> {branch.then}
          </span>
        </li>
      ))}
    </ul>
  );
}

/** One row of the timeline: date (beside the rail on wider screens, above the text on small ones), node and content. */
function Row({ date, node, line, children }: { date?: ReactNode; node: ReactNode; line: "solid" | "dashed" | null; children: ReactNode }) {
  return (
    <li className="grid grid-cols-[1.75rem_minmax(0,1fr)] gap-x-3 sm:grid-cols-[8rem_1.75rem_minmax(0,1fr)] sm:gap-x-4">
      <div className="hidden pt-1 text-right text-meta text-ink-soft sm:block">{date}</div>
      <div aria-hidden="true" className="relative flex justify-center">
        <span className="relative z-10 flex h-7 w-7 items-center justify-center">{node}</span>
        {line === "solid" ? <span className="absolute top-7 bottom-0 w-0.5 rounded-full bg-line" /> : null}
        {line === "dashed" ? <span className="absolute top-7 bottom-0 border-l-2 border-dashed border-line" /> : null}
      </div>
      <div className="min-w-0 pb-7">
        {date ? <div className="mb-1 text-meta text-ink-soft sm:hidden">{date}</div> : null}
        {children}
      </div>
    </li>
  );
}

function RailNode({ icon, className }: { icon?: IconName; className: string }) {
  return <span className={cn("flex items-center justify-center rounded-full", className)}>{icon ? <Icon name={icon} size={14} /> : null}</span>;
}

function StepCard({ step, first, cite, passages }: { step: ProcessStep; first: boolean; cite: Cite; passages: LegalPassages }) {
  return (
    <article className={cn("rounded-card border p-4 md:p-5", first ? "border-action/40 bg-mint" : "border-line bg-surface")}>
      <div className="flex flex-wrap items-center gap-2">
        <span className={cn("text-label font-semibold tracking-wider uppercase", first ? "text-mint-ink" : "text-ink-soft")}>{first ? "Próximo passo" : "Depois"}</span>
        {step.condition ? <Badge tone="neutral">{step.condition}</Badge> : null}
      </div>
      <h4 className="mt-1.5 text-lead leading-snug font-semibold">
        {step.title}
        {cite(step.sources)}
      </h4>
      <p className="mt-1.5 text-body">{step.detail}</p>
      <Branches branches={step.branches} onSurface={!first} />
      {step.overdue ? (
        <p className="mt-3 flex gap-2 text-meta text-warning">
          <Icon name="alert" size={16} className="mt-0.5 flex-none" />
          {OVERDUE}
        </p>
      ) : null}
      <LegalBasis refs={step.legal} passages={passages} />
    </article>
  );
}

function stepDateLabel(step: ProcessStep): ReactNode {
  return step.date ? <StepDate step={step} /> : undefined;
}

const CLOSING_NODE = {
  done: { icon: "check", className: "h-7 w-7 bg-success-bg text-success" },
  stopped: { icon: "close", className: "h-7 w-7 bg-danger-bg text-danger" },
  none: { icon: "info", className: "h-7 w-7 bg-sand text-sand-ink" },
} as const;

/**
 * "Situação atual e próximos passos": the rite and its stages, the documented
 * timeline up to the reference date, the current situation and what the rite
 * says comes next, with dates, outcomes and legal basis. When the event follows
 * no fixed rite, it says why there are no exact next steps.
 */
export function ProcessCard({ view, status, cite, passages }: { view: ProcessView; status: Status; cite: Cite; passages: LegalPassages }) {
  const hasFuture = view.next.length > 0 || view.scheduled.length > 0;
  // Without a rite, the header explains why there is no exact next step; the timeline does not repeat it.
  const closingRow = view.rite ? view.closing : null;

  return (
    <div className="overflow-hidden rounded-panel border border-line bg-surface">
      <header className={cn("px-4 py-5 sm:px-6 md:px-8 md:py-6", view.rite ? "bg-mint" : "bg-sand")}>
        <p className="eyebrow">Entendendo o processo</p>
        {view.rite ? (
          <>
            <h3 className="mt-1.5 text-h3 font-semibold">{view.rite.name}</h3>
            <p className="mt-1 max-w-2xl text-body text-ink-soft">{view.rite.about}</p>
            <LegalBasis refs={view.rite.legal} passages={passages} />
            {view.stages.length ? <StageTrack stages={view.stages} end={view.current?.end ?? null} /> : null}
            {view.rite.notes.map((note) => (
              <div key={note.text} className="mt-5 rounded-card bg-surface/80 p-4 text-meta">
                <p className="flex gap-2">
                  <Icon name="clock" size={16} className="mt-0.5 flex-none text-action" />
                  <span>{note.text}</span>
                </p>
                <LegalBasis refs={note.legal} passages={passages} className="ml-6" />
              </div>
            ))}
          </>
        ) : (
          <>
            <h3 className="mt-1.5 text-h3 font-semibold">{view.classified ? "Sem rito com etapas fixas" : "Etapa do processo ainda não indicada"}</h3>
            <p className="mt-1 max-w-2xl text-body text-sand-ink">{view.closing?.text}</p>
          </>
        )}
      </header>

      <div className="px-4 py-6 sm:px-6 md:px-8">
        <ol aria-label="Linha do tempo do acontecimento">
          {view.past.map((item, index) => (
            <Row key={`${item.date}-${index}`} date={item.date ? formatPartialDate(item.date) : "Sem data"} node={<RailNode className="h-2.5 w-2.5 bg-action" />} line="solid">
              <p className="pt-0.5 text-body">
                {item.label}
                {cite(item.sources)}
              </p>
            </Row>
          ))}

          <Row
            date={
              <>
                <span className="block text-label font-semibold tracking-wider text-blue-ink uppercase">Situação em</span>
                {formatPartialDate(status.asOf)}
              </>
            }
            node={<RailNode icon={view.current?.end === "done" ? "check" : "clock"} className="h-7 w-7 bg-action text-white ring-4 ring-blue" />}
            line={hasFuture || closingRow ? "dashed" : null}
          >
            <div className="rounded-card bg-blue p-4 md:p-5">
              <p className="text-label font-semibold tracking-wider text-blue-ink uppercase">Situação atual</p>
              <p className="mt-1 text-lead font-semibold">{status.label}</p>
              <p className="mt-1 text-body">
                {status.description}
                {cite(status.sources)}
              </p>
              {view.current ? (
                <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 rounded-control bg-surface px-3 py-2 text-meta">
                  <Icon name="route" size={16} className="flex-none text-action" />
                  <span className="font-semibold text-ink">Etapa do rito:</span>
                  <span>
                    {view.current.text}
                    {cite(view.current.sources)}
                  </span>
                </p>
              ) : null}
            </div>
          </Row>

          {view.next.map((step, index) => (
            <Row
              key={step.id}
              date={stepDateLabel(step)}
              node={index === 0 ? <RailNode icon="flag" className="h-7 w-7 border-2 border-action bg-surface text-action" /> : <RailNode className="h-3 w-3 border-2 border-action bg-surface" />}
              line={index < view.next.length - 1 || view.scheduled.length > 0 || closingRow ? "dashed" : null}
            >
              <StepCard step={step} first={index === 0} cite={cite} passages={passages} />
            </Row>
          ))}

          {view.scheduled.map((item, index) => (
            <Row
              key={`agendado-${item.date}-${index}`}
              date={formatPartialDate(item.date)}
              node={<RailNode icon="event" className="h-7 w-7 border border-line bg-paper text-ink-soft" />}
              line={index < view.scheduled.length - 1 || closingRow ? "dashed" : null}
            >
              <div className="rounded-card border border-dashed border-line p-4">
                <p className="text-label font-semibold tracking-wider text-ink-soft uppercase">Data prevista nas fontes</p>
                <p className="mt-1 text-body">
                  {item.label}
                  {cite(item.sources)}
                </p>
                {item.overdue ? <p className="mt-2 text-meta text-warning">{OVERDUE}</p> : null}
              </div>
            </Row>
          ))}

          {closingRow ? (
            <Row node={<RailNode icon={CLOSING_NODE[closingRow.kind].icon} className={CLOSING_NODE[closingRow.kind].className} />} line={null}>
              <div className="pt-0.5">
                <p className="font-semibold">{closingRow.kind === "done" ? "Rito concluído" : closingRow.kind === "stopped" ? "Rito encerrado" : "Sem passos fixos"}</p>
                <p className="mt-1 text-body text-ink-soft">{closingRow.text}</p>
                <LegalBasis refs={closingRow.legal} passages={passages} />
              </div>
            </Row>
          ) : null}
        </ol>

        {view.fronts.length ? (
          <section aria-labelledby="frentes-em-aberto" className="mt-1 border-t border-line-soft pt-6">
            <h3 id="frentes-em-aberto" className="flex items-center gap-2 text-lead font-semibold">
              <Icon name="layers" size={20} className="text-action" /> Também em aberto
            </h3>
            <p className="mt-1 text-meta text-ink-soft">Processos que seguem em paralelo e podem mudar a situação descrita acima.</p>
            <div className={cn("mt-4 grid gap-3", view.fronts.length > 1 && "md:grid-cols-2")}>
              {view.fronts.map((front) => (
                <article key={front.key} className="rounded-card border border-line bg-paper p-4 md:p-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-semibold">{front.title}</p>
                    {front.open ? <Badge tone="warning">Sem prazo fixo</Badge> : <Badge tone="mint">Rito definido</Badge>}
                  </div>
                  {front.steps.map((step) => (
                    <div key={step.id} className="mt-3">
                      <p className="font-semibold text-ink">
                        {step.title}
                        {cite(step.sources)}
                      </p>
                      {step.date ? (
                        <p className="mt-1 text-meta">
                          <StepDate step={step} />
                        </p>
                      ) : null}
                      <p className="mt-1 text-body">{step.detail}</p>
                      <Branches branches={step.branches} onSurface={false} />
                      {step.overdue ? <p className="mt-2 text-meta text-warning">{OVERDUE}</p> : null}
                      <LegalBasis refs={step.legal} passages={passages} />
                    </div>
                  ))}
                  {front.open ? (
                    <>
                      <p className="mt-2 text-body">{front.open.text}</p>
                      <LegalBasis refs={front.open.legal} passages={passages} />
                    </>
                  ) : null}
                </article>
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </div>
  );
}
