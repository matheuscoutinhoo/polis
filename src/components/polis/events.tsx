import Link from "next/link";
import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { Icon, type IconName } from "@/components/ui/icon";
import { cn, formatDate } from "@/lib/format";
import { THEME_LABEL } from "@/modules/events/themes";

type ChainLink = { slug: string; title: string };
type TimelineEvent = {
  slug: string;
  title: string;
  eventDate: Date;
  themes: string[];
  statusLabel: string;
  summary: string;
  updatedAt: Date;
  aiAssisted: boolean;
  /** Earlier post this event updates (a new stage of the same matter). */
  previous?: ChainLink | null;
  /** Later post that updates this one. */
  next?: (ChainLink & { eventDate: Date }) | null;
};

/** Discreet disclosure for analyses drafted with AI support, shown at the end of the content. */
export function AiAssistedNote({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 text-meta text-ink-soft", className)}>
      <Icon name="info" size={16} className="flex-none" />
      Gerado com apoio de Inteligência Artificial
    </span>
  );
}

/** Editorial chronological list: dates on the rail, one entry per event. */
export function EventTimeline({ events }: { events: TimelineEvent[] }) {
  return (
    <ol className="relative">
      {events.map((event, index) => (
        <li key={event.slug} className="grid grid-cols-[1.25rem_1fr] gap-x-4 md:grid-cols-[8.5rem_1.25rem_1fr]">
          <p className="hidden pt-1 text-meta text-ink-soft md:block">
            <time dateTime={event.eventDate.toISOString().slice(0, 10)}>{formatDate(event.eventDate)}</time>
          </p>
          <div className="relative flex justify-center" aria-hidden="true">
            <span className="absolute top-2.5 h-3 w-3 rounded-full bg-action" />
            {index < events.length - 1 ? <span className="absolute top-6 bottom-0 w-px bg-line" /> : null}
          </div>
          <article className="pb-10">
            <p className="text-meta text-ink-soft md:hidden">
              <time dateTime={event.eventDate.toISOString().slice(0, 10)}>{formatDate(event.eventDate)}</time>
            </p>
            <div className="mt-1 flex flex-wrap gap-2 md:mt-0">
              {event.themes.map((theme) => (
                <Badge key={theme} tone="blue">
                  {THEME_LABEL[theme] ?? theme}
                </Badge>
              ))}
              <Badge tone="neutral">{event.statusLabel}</Badge>
              {event.previous ? (
                <Badge tone="lilac">
                  <Icon name="history" size={14} /> Atualização
                </Badge>
              ) : null}
            </div>
            <h2 className="mt-2 text-h3 font-semibold">
              <Link href={`/acontecimentos/${event.slug}`} className="hover:text-action-hover focus-visible:outline-none focus-visible:underline">
                {event.title}
              </Link>
            </h2>
            <p className="mt-2 max-w-3xl text-body text-ink-soft">{event.summary}</p>
            {event.previous || event.next ? (
              <ul className="mt-3 flex max-w-3xl flex-col gap-1.5 text-meta" aria-label="Outras publicações desta matéria">
                {event.previous ? (
                  <li className="flex items-start gap-2 border-l-4 border-lilac-ink/40 pl-3 text-ink-soft">
                    <Icon name="history" size={16} className="mt-0.5 flex-none text-lilac-ink" />
                    <span>
                      <span className="font-semibold text-lilac-ink">Atualiza </span>
                      <Link href={`/acontecimentos/${event.previous.slug}`} className="text-link">
                        {event.previous.title}
                      </Link>
                    </span>
                  </li>
                ) : null}
                {event.next ? (
                  <li className="flex items-start gap-2 border-l-4 border-blue-ink/40 pl-3 text-ink-soft">
                    <Icon name="arrowRight" size={16} className="mt-0.5 flex-none text-blue-ink" />
                    <span>
                      <span className="font-semibold text-blue-ink">Atualizado em {formatDate(event.next.eventDate)} por </span>
                      <Link href={`/acontecimentos/${event.next.slug}`} className="text-link">
                        {event.next.title}
                      </Link>
                    </span>
                  </li>
                ) : null}
              </ul>
            ) : null}
            <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-meta">
              <Link href={`/acontecimentos/${event.slug}`} className="text-link inline-flex items-center gap-1.5">
                Entender este acontecimento <Icon name="arrowRight" size={16} />
              </Link>
              <span className="text-ink-soft">Última atualização: {formatDate(event.updatedAt)}</span>
              {event.aiAssisted ? <AiAssistedNote /> : null}
            </p>
          </article>
        </li>
      ))}
    </ol>
  );
}

/** Impact mechanism: decision → practical change → affected group → conditions, drawn as a flow. */
export function ImpactMechanism({ kind, decision, change, group, conditions, citations }: { kind: "DOCUMENTED" | "POSSIBLE"; decision: string; change: string; group: string; conditions: string; citations?: ReactNode }) {
  const steps: Array<{ title: string; text: string; bg: string; icon: IconName }> = [
    { title: "Decisão", text: decision, bg: "bg-mint", icon: "edit" },
    { title: "Mudança prática", text: change, bg: "bg-blue", icon: "layers" },
    { title: "Grupo afetado", text: group, bg: "bg-lilac", icon: "user" },
    { title: "Condições e limites", text: conditions, bg: "bg-sand", icon: "alert" },
  ];
  return (
    <article className="surface-card p-4 md:p-5">
      <div className="flex flex-wrap items-center gap-2">
        <Badge tone={kind === "DOCUMENTED" ? "success" : "warning"}>{kind === "DOCUMENTED" ? "Consequência documentada" : "Cenário possível (condicional)"}</Badge>
        {citations}
      </div>
      <ol className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {steps.map((step, index) => (
          <li key={step.title} className={`${step.bg} relative rounded-card p-4`}>
            <p className="flex items-start gap-2 font-semibold">
              <span aria-hidden="true" className="inline-flex h-8 w-8 flex-none items-center justify-center rounded-full bg-surface text-action">
                <Icon name={step.icon} size={16} />
              </span>
              <span className="mt-1">{step.title}</span>
            </p>
            <p className="mt-2 text-meta">{step.text}</p>
            {index < steps.length - 1 ? (
              <span
                aria-hidden="true"
                className="absolute -bottom-[15px] left-1/2 z-10 flex h-6 w-6 -translate-x-1/2 rotate-90 items-center justify-center rounded-full border border-line bg-surface text-action sm:hidden xl:top-1/2 xl:-right-[15px] xl:bottom-auto xl:left-auto xl:flex xl:translate-x-0 xl:-translate-y-1/2 xl:rotate-0"
              >
                <Icon name="arrowRight" size={14} />
              </span>
            ) : null}
          </li>
        ))}
      </ol>
    </article>
  );
}
