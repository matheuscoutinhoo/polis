import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { SignupGate } from "@/components/auth/signup-gate";
import { EventTimeline } from "@/components/polis/events";
import { ChipScroller, FilterCount } from "@/components/ui/filter-chips";
import { Icon, type IconName } from "@/components/ui/icon";
import { Pagination } from "@/components/ui/pagination";
import { EmptyState } from "@/components/ui/topic";
import { formatDateTime, plural } from "@/lib/format";
import { getContentUser } from "@/lib/session";
import { aiConfigured } from "@/modules/ai/provider";
import { eventContentSchema } from "@/modules/events/content";
import { nextSlot, readIngestionSettings } from "@/modules/events/ingest/schedule";
import { lastFinishedIngestion } from "@/modules/events/ingest/service";
import { RELATIVE_PERIODS, isRelativePeriod, parseEventPeriod, periodDates, periodRange, periodWords, type EventPeriod } from "@/modules/events/periods";
import { countPublishedEventsByPeriod, countPublishedEventsByTheme, listPublishedEvents, type PeriodCounts } from "@/modules/events/service";
import { EVENT_THEMES, THEME_LABEL, isEventTheme } from "@/modules/events/themes";

export const metadata: Metadata = { title: "Acontecimentos" };

const PAGE_SIZE = 20;
const EVENT_UNIT = ["acontecimento", "acontecimentos"] as const;

type Filters = { theme: string | null; period: EventPeriod | null };

function Intro({ timesPerDay }: { timesPerDay: number }) {
  const frequency = timesPerDay === 1 ? "uma vez por dia" : timesPerDay === 2 ? "duas vezes por dia" : `${timesPerDay} vezes por dia`;
  return (
    <>
      <p className="eyebrow eyebrow-neutral">Acontecimentos</p>
      <h1 className="mt-2 text-display-sm font-semibold md:text-display">Acontecimentos da política brasileira</h1>
      <p className="mt-3 max-w-3xl text-lead text-ink-soft">
        Fatos documentados em fontes oficiais, com contexto, situação atual, impactos e argumentos atribuídos a quem os defende.{" "}
        {timesPerDay
          ? `A lista recebe novas decisões ${frequency}, a partir das notícias oficiais do Senado e da Câmara; a seleção não é personalizada.`
          : "A seleção não é personalizada nem é uma cobertura em tempo real."}
      </p>
    </>
  );
}

function buildHref({ theme, period }: Filters, page = 1) {
  const search = new URLSearchParams();
  if (period) search.set("periodo", period);
  if (theme) search.set("tema", theme);
  if (page > 1) search.set("pagina", String(page));
  const query = search.toString();
  return query ? `/acontecimentos?${query}` : "/acontecimentos";
}

/** When the list was last fed by the search of official news, and when it runs again. */
function UpdateLine({ last, next }: { last: { finishedAt: Date | null; published: number } | null; next: Date }) {
  return (
    <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-meta text-ink-soft">
      <span className="inline-flex items-center gap-1.5">
        <Icon name="clock" size={16} className="flex-none text-action" />
        {last?.finishedAt
          ? `Última busca: ${formatDateTime(last.finishedAt)} · ${last.published ? plural(last.published, "acontecimento novo", "acontecimentos novos") : "nenhuma publicação nova"}`
          : "A primeira busca automática ainda não foi feita"}
      </span>
      <span>Próxima busca: {formatDateTime(next)}</span>
    </p>
  );
}

/** A labeled row of filter chips; the label is visual, the chips carry the name of the filter. */
function FilterRow({ icon, title, children }: { icon: IconName; title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:gap-4">
      <p aria-hidden="true" className="flex flex-none items-center gap-2 text-label font-semibold uppercase tracking-wider text-ink-soft sm:w-24 sm:pt-3.5">
        <Icon name={icon} size={16} className="flex-none text-action" />
        {title}
      </p>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}

function FilterChip({ href, active, count, children }: { href: string; active: boolean; count?: number; children: ReactNode }) {
  return (
    <Link href={href} className="chip gap-2" aria-current={active ? "true" : undefined}>
      {children}
      {count === undefined ? null : <FilterCount value={count} active={active} unit={EVENT_UNIT} />}
    </Link>
  );
}

/** How many events the list shows and which filters produce it. */
function ListSummary({ total, filters, now }: { total: number; filters: Filters; now: Date }) {
  const { theme, period } = filters;
  const parts = [
    period ? (isRelativePeriod(period) ? `${periodWords(period).label}: ${periodDates(period, now)}` : period) : null,
    theme ? THEME_LABEL[theme] : null,
  ].filter((part): part is string => Boolean(part));
  const count = <span className="font-semibold text-ink">{plural(total, "acontecimento", "acontecimentos")}</span>;
  if (!parts.length) {
    return (
      <p className="mt-6 border-t border-line-soft pt-4 text-meta text-ink-soft">
        {count} publicados, do mais recente ao mais antigo
      </p>
    );
  }
  return (
    <p className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-line-soft pt-4 text-meta text-ink-soft">
      {count}
      {parts.map((part) => (
        <span key={part} className="inline-flex items-center gap-2">
          <span aria-hidden="true">·</span>
          {part}
        </span>
      ))}
      <Link href="/acontecimentos" className="text-link ml-1 inline-flex items-center gap-1">
        <Icon name="close" size={14} className="flex-none" />
        Limpar filtros
      </Link>
    </p>
  );
}

/** Nothing in the chosen period or theme: point to the closest wider period that has events. */
function EmptyList({ filters, counts, nextSearch }: { filters: Filters; counts: PeriodCounts; nextSearch: Date | null }) {
  const { theme, period } = filters;
  const themeLabel = theme ? THEME_LABEL[theme] : null;
  const title = period
    ? `Nenhum acontecimento ${themeLabel ? `de ${themeLabel} ` : ""}${periodWords(period).during}`
    : theme
      ? "Nenhum acontecimento publicado neste tema"
      : "Nenhum acontecimento publicado ainda";
  const after = period && isRelativePeriod(period) ? RELATIVE_PERIODS.findIndex((p) => p.key === period) + 1 : RELATIVE_PERIODS.length;
  const wider = RELATIVE_PERIODS.slice(after).find((p) => counts.periods[p.key] > 0);
  const suggestions: Array<{ href: string; label: string }> = [];
  if (wider) suggestions.push({ href: buildHref({ theme, period: wider.key }), label: `Ver acontecimentos ${wider.of} (${counts.periods[wider.key]})` });
  else if (period && counts.all > 0) suggestions.push({ href: buildHref({ theme, period: null }), label: `Ver todas as datas (${counts.all})` });
  if (theme) suggestions.push({ href: buildHref({ theme: null, period }), label: "Ver todos os temas" });
  const soon = period === "hoje" || period === "semana" ? nextSearch : null;
  const widerExists = Boolean(wider) || (period !== null && counts.all > 0);
  const hint = soon
    ? `Novas decisões entram pela busca automática de notícias oficiais; a próxima é em ${formatDateTime(soon)}.`
    : widerExists
      ? theme
        ? "Tente um período mais amplo ou outro tema."
        : "Tente um período mais amplo."
      : theme
        ? `Ainda não há acontecimentos de ${themeLabel} publicados; veja os outros temas.`
        : "Os acontecimentos aparecem aqui assim que forem publicados.";
  return (
    <EmptyState
      icon="event"
      title={title}
      action={
        suggestions.length ? (
          <div className="flex flex-wrap gap-2">
            {suggestions.map((suggestion) => (
              <Link key={suggestion.href} href={suggestion.href} className="btn btn-secondary btn-sm">
                {suggestion.label}
              </Link>
            ))}
          </div>
        ) : null
      }
    >
      <p>{hint}</p>
    </EmptyState>
  );
}

export default async function EventsPage({ searchParams }: { searchParams: Promise<{ tema?: string; periodo?: string; pagina?: string }> }) {
  const { tema, periodo, pagina } = await searchParams;
  const now = new Date();
  const filters: Filters = { theme: isEventTheme(tema) ? tema : null, period: parseEventPeriod(periodo, now) };
  const { theme, period } = filters;
  const requestedPage = Math.max(1, Number.parseInt(pagina ?? "1", 10) || 1);
  const user = await getContentUser();
  const settings = readIngestionSettings();
  // The automatic search only adds events when the AI is configured.
  const timesPerDay = settings.enabled && aiConfigured() ? settings.hours.length : 0;

  if (!user) {
    return (
      <div className="page-frame py-8 md:py-12">
        <Intro timesPerDay={timesPerDay} />
        <SignupGate
          path={buildHref(filters)}
          eyebrow="Acesso com conta"
          title="Crie uma conta para acompanhar os acontecimentos"
          perks={["Todos os acontecimentos explicados", "Situação atual e próximos passos", "Impactos e argumentos atribuídos", "Fontes oficiais e discussões"]}
          className="mt-8"
        >
          A lista de acontecimentos fica disponível para quem tem conta. Com ela, você acompanha o que aconteceu, por que importa e de onde vem cada informação.
        </SignupGate>
      </div>
    );
  }

  const range = period ? periodRange(period, now) : null;
  // Faceted counts: periods within the chosen theme, themes within the chosen dates.
  const [counts, themeCounts] = await Promise.all([countPublishedEventsByPeriod(theme, now), countPublishedEventsByTheme(range)]);
  const total = theme ? (themeCounts.themes[theme] ?? 0) : themeCounts.all;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const page = Math.min(requestedPage, totalPages);
  const [events, lastSearch] = await Promise.all([
    listPublishedEvents({ theme, range, skip: (page - 1) * PAGE_SIZE, take: PAGE_SIZE }),
    timesPerDay ? lastFinishedIngestion() : null,
  ]);
  const nextSearch = timesPerDay ? nextSlot(now, settings.hours, settings.timeZone) : null;

  // Options without events stay hidden until they have some; the chosen one always shows.
  const years = counts.years.map(({ year, count }) => ({ key: String(year) as EventPeriod, label: String(year), count }));
  if (period && !isRelativePeriod(period) && !years.some((option) => option.key === period)) {
    years.push({ key: period, label: period, count: 0 });
    years.sort((a, b) => Number(b.key) - Number(a.key));
  }
  const periodOptions = [...RELATIVE_PERIODS.map((option) => ({ key: option.key as EventPeriod, label: option.label, count: counts.periods[option.key] })), ...years];
  const visiblePeriods = periodOptions.filter((option) => option.count > 0 || option.key === period);
  const visibleThemes = EVENT_THEMES.map((option) => ({ ...option, count: themeCounts.themes[option.key] ?? 0 })).filter((option) => option.count > 0 || option.key === theme);

  return (
    <div className="page-frame py-8 md:py-12">
      <Intro timesPerDay={timesPerDay} />
      {nextSearch ? <UpdateLine last={lastSearch} next={nextSearch} /> : null}

      {visiblePeriods.length || visibleThemes.length ? (
        <div className="mt-8 flex flex-col gap-3 sm:gap-2">
          {visiblePeriods.length ? (
            <FilterRow icon="event" title="Período">
              <ChipScroller label="Filtrar por período">
                <FilterChip href={buildHref({ theme, period: null })} active={!period} count={counts.all}>
                  Todas as datas
                </FilterChip>
                {visiblePeriods.map((option) => (
                  <FilterChip key={option.key} href={buildHref({ theme, period: option.key })} active={period === option.key} count={option.count}>
                    {option.label}
                  </FilterChip>
                ))}
              </ChipScroller>
            </FilterRow>
          ) : null}
          {visibleThemes.length ? (
            <FilterRow icon="grid" title="Tema">
              <ChipScroller label="Filtrar por tema">
                <FilterChip href={buildHref({ theme: null, period })} active={!theme} count={themeCounts.all}>
                  Todos os temas
                </FilterChip>
                {visibleThemes.map((option) => (
                  <FilterChip key={option.key} href={buildHref({ theme: option.key, period })} active={theme === option.key} count={option.count}>
                    {option.label}
                  </FilterChip>
                ))}
              </ChipScroller>
            </FilterRow>
          ) : null}
        </div>
      ) : null}

      {total > 0 || theme || period ? <ListSummary total={total} filters={filters} now={now} /> : null}

      <div className="mt-8 max-w-5xl">
        {events.length ? (
          <>
            <EventTimeline
              events={events.map((event) => {
                const content = eventContentSchema.safeParse(event.content);
                const previous = event.previousEvent;
                return {
                  slug: event.slug,
                  title: event.title,
                  eventDate: event.eventDate,
                  themes: event.themes,
                  statusLabel: event.statusLabel,
                  summary: content.success ? content.data.summary.text : "",
                  updatedAt: event.lastReviewedAt ?? event.updatedAt,
                  aiAssisted: event.aiAssisted,
                  previous: previous && previous.status === "PUBLISHED" && !previous.isDemo ? { slug: previous.slug, title: previous.title } : null,
                  next: event.nextEvents[0] ?? null,
                };
              })}
            />
            <Pagination page={page} totalPages={totalPages} hrefFor={(p) => buildHref(filters, p)} label="Páginas de acontecimentos" />
          </>
        ) : (
          <EmptyList filters={filters} counts={counts} nextSearch={nextSearch} />
        )}
      </div>
    </div>
  );
}
