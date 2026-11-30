import type { ReactNode } from "react";
import Link from "next/link";
import { AffinityExplorer, type ExplorerCurrent, type ExplorerDimension } from "@/components/questionnaire/affinity-explorer";
import { BAND_LABEL, DimensionScale, LEVEL_LABEL, joinList, leanText } from "@/components/questionnaire/result-components";
import { DIMENSION_ICON, ProximityRing, proximityPoints } from "@/components/questionnaire/result-visuals";
import { Icon, type IconName } from "@/components/ui/icon";
import { cn, formatDecimal, plural } from "@/lib/format";
import { DIMENSION_BY_KEY } from "@/modules/diagnostic/dimensions";
import { PROFILE_BY_KEY, type CurrentKey } from "@/modules/diagnostic/profiles";
import {
  BAND_MODERATE,
  MEANINGFUL_CHANGE,
  MIN_VALID_PER_DIMENSION,
  PROXIMITY_ZERO_DISTANCE,
  leanOf,
  type AffinityResult,
  type QuestionnaireResult,
} from "@/modules/diagnostic/scoring";

export function joinNames(keys: string[]) {
  return joinList(keys.map((k) => PROFILE_BY_KEY[k as keyof typeof PROFILE_BY_KEY]?.name ?? k));
}

/** Lessons completed in each module, keyed by module slug (each current's module has the current's key as slug). */
export type ModuleProgress = Record<string, { done: number; total: number }>;

type SummaryItem = { icon: IconName; tone: string; content: ReactNode };

/** The result in a few sentences: closest currents, marked inclinations, divided and insufficient dimensions. */
function ResultSummary({ result }: { result: QuestionnaireResult }) {
  const comparable = result.affinities.filter((a) => a.comparable && a.index !== null);
  const closest = comparable.filter((a) => result.closest.includes(a.key));
  const points = (index: number | null) => (index === null ? "—" : `${proximityPoints(index)}`);
  const marked = result.dimensions.flatMap((d) => {
    if (d.score === null || d.pattern === "MIXED") return [];
    const lean = leanOf(d.score);
    if (!lean.side || (lean.level !== "MODERATE" && lean.level !== "STRONG")) return [];
    const dimension = DIMENSION_BY_KEY[d.key];
    const pole = lean.side === "POSITIVE" ? dimension.positiveShort : dimension.negativeShort;
    return [`${LEVEL_LABEL[lean.level].replace("Inclinação ", "")} para “${pole}” (${dimension.shortTitle})`];
  });
  const divided = result.dimensions.filter((d) => d.pattern === "MIXED").map((d) => DIMENSION_BY_KEY[d.key].shortTitle);
  const insufficient = result.dimensions.filter((d) => d.status !== "OK").map((d) => DIMENSION_BY_KEY[d.key].shortTitle);

  const items: SummaryItem[] = [];
  items.push({
    icon: "target",
    tone: "bg-lilac text-lilac-ink",
    content:
      result.affinityStatus !== "OK" ? (
        <>
          Há respostas válidas suficientes em menos de duas dimensões, por isso não calculamos afinidades. A trilha segue a ordem geral; você pode refazer o questionário
          quando quiser.
        </>
      ) : closest.length === 1 ? (
        <>
          Suas respostas ficam mais próximas de <strong>{joinNames([closest[0].key])}</strong>: proximidade {points(closest[0].index)} de 100, dentro da faixa da corrente em{" "}
          {closest[0].dimensions.filter((d) => d.distance === 0).length} de {closest[0].dimensions.length} dimensões comparadas.
        </>
      ) : closest.length > 1 ? (
        <>
          Suas respostas ficam mais próximas de <strong>{joinNames(closest.map((a) => a.key))}</strong>, com proximidades muito parecidas (
          {joinList(closest.map((a) => points(a.index)))} de 100).
        </>
      ) : comparable.length === 0 ? (
        <>
          Nenhuma corrente de referência pôde ser comparada: as dimensões com respostas válidas suficientes não são as dimensões em que as correntes têm faixa definida. A
          trilha segue a ordem geral.
        </>
      ) : (
        <>
          Nenhuma corrente de referência ficou próxima das suas respostas: todas ficaram abaixo de {Math.round(BAND_MODERATE * 100)} de 100. As menos distantes foram{" "}
          {joinNames(comparable.slice(0, 2).map((a) => a.key))} ({joinList(comparable.slice(0, 2).map((a) => points(a.index)))} de 100).
        </>
      ),
  });
  items.push({
    icon: "scale",
    tone: "bg-mint text-mint-ink",
    content: marked.length
      ? `Inclinações mais marcadas: ${joinList(marked)}.`
      : "Nenhuma dimensão teve inclinação moderada ou forte: suas respostas ficaram mais perto do equilíbrio entre os polos.",
  });
  if (divided.length) {
    items.push({ icon: "layers", tone: "bg-sand text-sand-ink", content: `Posições divididas em ${joinList(divided)}: respostas firmes nas duas direções, que se compensam.` });
  }
  if (insufficient.length) {
    items.push({
      icon: "alert",
      tone: "bg-sand text-sand-ink",
      content: `Sem respostas válidas suficientes em ${joinList(insufficient)}, ${insufficient.length > 1 ? "que ficam" : "que fica"} fora das afinidades.`,
    });
  }

  return (
    <ul className="mt-4 flex flex-col gap-3">
      {items.map((item, index) => (
        <li key={index} className="flex items-start gap-3 rounded-card border border-line bg-surface p-4 md:p-5">
          <span aria-hidden="true" className={cn("inline-flex h-10 w-10 flex-none items-center justify-center rounded-full", item.tone)}>
            <Icon name={item.icon} size={20} />
          </span>
          <p className="min-w-0 pt-1.5 text-reading leading-[1.75rem]">{item.content}</p>
        </li>
      ))}
    </ul>
  );
}

function rankLabel(affinity: AffinityResult, close: boolean) {
  if (affinity.rank === null) return null;
  if (affinity.tiedWith.length) return `${affinity.rank}ª, empatada`;
  return close ? `${affinity.rank}ª mais próxima` : `${affinity.rank}ª menos distante`;
}

/** A highlighted current: proximity ring, where the answers fall in each dimension, progress in its module and where to study it. */
function HighlightCard({ affinity, progress, close, wide }: { affinity: AffinityResult; progress?: { done: number; total: number }; close: boolean; wide: boolean }) {
  const profile = PROFILE_BY_KEY[affinity.key];
  const points = proximityPoints(affinity.index ?? 0);
  const inside = affinity.dimensions.filter((d) => d.distance === 0).length;
  const rank = rankLabel(affinity, close);
  return (
    <article
      aria-labelledby={`destaque-${affinity.key}`}
      className={cn(
        "topic-card relative isolate flex flex-col gap-5 overflow-hidden rounded-panel border border-transparent p-5 md:p-7",
        close ? "bg-lilac" : "bg-sand",
        wide && "md:flex-row md:items-start md:gap-8",
      )}
    >
      <Icon
        name="lightbulb"
        size={wide ? 280 : 200}
        strokeWidth={1.25}
        data-motion="glow"
        className={cn("topic-watermark pointer-events-none absolute -right-10 -bottom-12 -z-10", close ? "text-lilac-ink" : "text-sand-ink")}
      />
      <div className={cn("flex flex-none items-center gap-4", wide && "md:flex-col md:items-start")}>
        <ProximityRing points={points} size={wide ? 136 : 112} stroke={wide ? 12 : 10} tone={close ? "action" : "sand"} track="var(--color-surface)">
          <span className={cn("font-semibold tabular-nums text-ink", wide ? "text-[2.5rem]" : "text-[2rem]")}>{points}</span>
          <span className="mt-1 text-label font-semibold text-ink-soft">de 100</span>
        </ProximityRing>
        <div className={cn("flex flex-col gap-1.5", wide && "md:items-start")}>
          {rank ? <span className="rounded-full bg-surface px-3 py-1 text-label font-semibold uppercase tracking-wider text-action">{rank}</span> : null}
          {affinity.band ? <span className={cn("text-meta font-semibold", close ? "text-lilac-ink" : "text-sand-ink")}>{BAND_LABEL[affinity.band]}</span> : null}
        </div>
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <h3 id={`destaque-${affinity.key}`} className={cn("font-serif font-semibold", wide ? "text-[2rem] leading-tight" : "text-h2")}>
          {profile.name}
        </h3>
        <p className="mt-2 max-w-2xl text-body text-ink">{profile.summary}</p>
        <p className="mt-4 text-label font-semibold uppercase tracking-wider text-ink-soft">
          Dentro da faixa em {inside} de {affinity.dimensions.length} dimensões comparadas
        </p>
        <ul className="mt-2 flex flex-wrap gap-2">
          {affinity.dimensions.map((compared) => {
            const dimension = DIMENSION_BY_KEY[compared.key];
            const within = compared.distance === 0;
            return (
              <li key={compared.key} className={cn("inline-flex items-center gap-1.5 rounded-full py-1 pr-3 pl-1.5 text-meta", within ? "bg-surface text-ink" : "bg-surface/60 text-ink-soft")}>
                <span
                  aria-hidden="true"
                  className={cn("inline-flex h-6 w-6 flex-none items-center justify-center rounded-full", within ? "bg-action text-white" : "bg-surface text-control")}
                >
                  <Icon name={within ? "check" : DIMENSION_ICON[compared.key]} size={13} />
                </span>
                <span className="font-semibold">{dimension.shortTitle}</span>
                <span>{within ? "dentro" : `a ${formatDecimal(compared.distance, 2)}`}</span>
              </li>
            );
          })}
        </ul>
        {progress && progress.total > 0 ? (
          <div className="mt-5 max-w-md">
            <p className="text-meta text-ink">
              {progress.done === progress.total
                ? `Você concluiu as ${plural(progress.total, "lição", "lições")} do módulo.`
                : `Você concluiu ${progress.done} de ${plural(progress.total, "lição", "lições")} do módulo.`}
            </p>
            <div className="progress-track mt-2 bg-surface" aria-hidden="true">
              <div className="progress-fill" style={{ width: `${Math.round((progress.done / progress.total) * 100)}%` }} />
            </div>
          </div>
        ) : null}
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
          <Link href={`/aprender/${affinity.key}`} className="btn btn-primary">
            <Icon name="book" size={18} /> {progress && progress.done > 0 && progress.done < progress.total ? "Continuar" : "Estudar"} {profile.name}
          </Link>
          <Link href={`/fontes-e-metodo#perfil-${affinity.key}`} className="text-link inline-flex min-h-[44px] items-center gap-1.5 font-semibold">
            <Icon name="document" size={18} /> Faixas e fontes
          </Link>
        </div>
      </div>
    </article>
  );
}

/** The currents with the highest proximity, highlighted (or the least distant, when none is close). */
function ClosestCurrents({ result, progress }: { result: QuestionnaireResult; progress?: ModuleProgress }) {
  if (result.affinityStatus !== "OK") return null;
  const comparable = result.affinities.filter((a) => a.comparable && a.index !== null);
  if (comparable.length === 0) return null;
  const closest = comparable.filter((a) => result.closest.includes(a.key));
  const close = closest.length > 0;
  const featured = close ? closest.slice(0, 3) : comparable.slice(0, 2);
  const wide = featured.length === 1;
  return (
    <section aria-labelledby="mais-proximas" className="mt-12 scroll-mt-24">
      <div className="flex items-center gap-3">
        <span aria-hidden="true" className="inline-flex h-11 w-11 flex-none items-center justify-center rounded-full bg-action text-white">
          <Icon name="target" size={22} />
        </span>
        <h2 id="mais-proximas" className="text-h2 font-semibold">
          {close ? (closest.length > 1 ? "Correntes mais próximas" : "Corrente mais próxima") : "Correntes menos distantes"}
        </h2>
      </div>
      <p className="mt-2 max-w-3xl text-body text-ink-soft">
        {close
          ? "Onde suas respostas mais coincidem com as faixas de referência. Proximidade não é identidade nem recomendação: todas as correntes continuam disponíveis para estudo, na ordem que você escolher."
          : `Nenhuma corrente chegou a ${Math.round(BAND_MODERATE * 100)} de 100. Estas foram as menos distantes das suas respostas; proximidade não é identidade nem recomendação.`}
        {close && closest.length > featured.length ? ` Outras ${closest.length - featured.length} ficaram no mesmo patamar e aparecem logo abaixo.` : ""}
      </p>
      <div className={cn("mt-5 grid gap-4", featured.length === 2 && "lg:grid-cols-2", featured.length === 3 && "lg:grid-cols-3")}>
        {featured.map((affinity) => (
          <HighlightCard key={affinity.key} affinity={affinity} progress={progress?.[affinity.key]} close={close} wide={wide} />
        ))}
      </div>
    </section>
  );
}

function explorerData(result: QuestionnaireResult): { currents: ExplorerCurrent[]; dimensions: ExplorerDimension[] } {
  const dimensions: ExplorerDimension[] = result.dimensions.map((d) => {
    const dimension = DIMENSION_BY_KEY[d.key];
    return {
      key: d.key,
      title: dimension.title,
      shortTitle: dimension.shortTitle,
      negativeShort: dimension.negativeShort,
      positiveShort: dimension.positiveShort,
      userScore: d.status === "OK" ? d.score : null,
      reading: leanText(d, dimension),
    };
  });
  const currents: ExplorerCurrent[] = result.affinities.flatMap((affinity) => {
    const profile = PROFILE_BY_KEY[affinity.key as CurrentKey];
    if (!profile) return [];
    const ranges = result.dimensions.flatMap((d) => {
      const range = profile.ranges[d.key];
      if (!range) return [];
      const compared = affinity.dimensions.find((c) => c.key === d.key);
      return [
        {
          key: d.key,
          min: range.min,
          max: range.max,
          inference: range.support === "EDITORIAL_INFERENCE",
          distance: compared ? compared.distance : null,
          proximity: compared ? compared.proximity : null,
        },
      ];
    });
    const points = affinity.comparable && affinity.index !== null ? proximityPoints(affinity.index) : null;
    return [
      {
        key: affinity.key,
        name: profile.name,
        summary: profile.summary,
        points,
        bandLabel: affinity.band ? BAND_LABEL[affinity.band] : null,
        rank: affinity.rank,
        tied: affinity.tiedWith.length > 0,
        limited: affinity.limited,
        closest: result.closest.includes(affinity.key),
        inside: affinity.dimensions.filter((c) => c.distance === 0).length,
        compared: affinity.dimensions.length,
        ranges,
        moduleHref: `/aprender/${affinity.key}`,
        sourcesHref: `/fontes-e-metodo#perfil-${affinity.key}`,
      },
    ];
  });
  return { currents, dimensions };
}

/** Summary, the closest currents, the five dimensions and every reference current of one result. */
export function ResultReport({ result, progress }: { result: QuestionnaireResult; progress?: ModuleProgress }) {
  const explorer = result.affinityStatus === "OK" ? explorerData(result) : null;
  return (
    <>
      <section aria-labelledby="sintese" className="mt-10 max-w-4xl scroll-mt-24">
        <h2 id="sintese" className="text-h2 font-semibold">
          Síntese
        </h2>
        <ResultSummary result={result} />
      </section>

      <ClosestCurrents result={result} progress={progress} />

      <section aria-labelledby="dimensoes" className="mt-12 scroll-mt-24">
        <h2 id="dimensoes" className="text-h2 font-semibold">
          Cinco dimensões independentes
        </h2>
        <p className="mt-2 max-w-3xl text-body text-ink-soft">
          Cada dimensão é calculada separadamente. Os dois polos não são “certo” e “errado”, nem esquerda e direita: são ênfases diferentes diante de dilemas reais. Na escala, a
          faixa destacada mostra o nível da inclinação (intermediária, leve, moderada ou forte); abaixo dela, veja como suas respostas se dividiram.
        </p>
        <div className="mt-5 grid gap-4 lg:grid-cols-2">
          {result.dimensions.map((dimension) => (
            <DimensionScale key={dimension.key} result={dimension} />
          ))}
        </div>
      </section>

      {explorer ? (
        <section aria-labelledby="correntes" className="mt-12 scroll-mt-24">
          <h2 id="correntes" className="text-h2 font-semibold">
            Correntes de referência
          </h2>
          <p className="mt-2 max-w-3xl text-body text-ink-soft">
            Abra um cartão para ver, dimensão por dimensão, onde suas respostas caem em relação à faixa de cada corrente, ou compare todas as correntes numa mesma dimensão. As
            faixas são documentadas com fontes em{" "}
            <Link href="/fontes-e-metodo#perfis" className="text-link">
              Fontes e método
            </Link>
            ; a ordem vai da mais próxima à mais distante, e todas continuam disponíveis no catálogo.
          </p>
          <div className="mt-5">
            <AffinityExplorer currents={explorer.currents} dimensions={explorer.dimensions} pointsPerTenth={Math.round(10 / PROXIMITY_ZERO_DISTANCE)} />
          </div>
        </section>
      ) : null}
    </>
  );
}

const LIMITS: Array<{ icon: IconName; title: string; text: string }> = [
  { icon: "document", title: "Modelagem editorial", text: "As dimensões e as faixas das correntes são uma escolha documentada da Polis, não um teste validado." },
  {
    icon: "scale",
    title: "Resultado aproximado",
    text: `Com 10 situações por dimensão, diferenças menores que ${formatDecimal(MEANINGFUL_CHANGE, 1)} no escore não indicam uma mudança real de posição.`,
  },
  { icon: "info", title: "“Não sei” fica de fora", text: `Não conta como posição. Dimensões com menos de ${MIN_VALID_PER_DIMENSION} respostas válidas não entram nas afinidades.` },
  { icon: "layers", title: "Empate é empate", text: "Proximidades iguais aparecem empatadas; para ordenar a trilha, vale a ordem editorial fixa." },
  { icon: "lock", title: "Só suas respostas contam", text: "Leituras, cliques, exercícios e fóruns nunca alteram este resultado." },
];

/** What the result can and cannot say, as a panel of short, scannable limits. */
export function ResultLimits() {
  return (
    <section aria-labelledby="limites" className="rounded-panel bg-sand p-5 md:p-6">
      <div className="flex items-center gap-3">
        <span className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-full bg-surface text-sand-ink" aria-hidden="true">
          <Icon name="alert" size={20} />
        </span>
        <h3 id="limites" className="text-lead font-semibold">
          Limites deste resultado
        </h3>
      </div>
      <ul className="mt-4 flex flex-col gap-2.5">
        {LIMITS.map((item) => (
          <li key={item.title} className="flex items-start gap-3 rounded-card bg-surface p-3">
            <span className="inline-flex h-8 w-8 flex-none items-center justify-center rounded-[10px] bg-sand text-sand-ink" aria-hidden="true">
              <Icon name={item.icon} size={16} />
            </span>
            <span className="min-w-0">
              <span className="block text-meta font-semibold text-ink">{item.title}</span>
              <span className="block text-meta text-ink-soft">{item.text}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
