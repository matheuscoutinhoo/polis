import type { ReactNode } from "react";
import Link from "next/link";
import { Icon, type IconName } from "@/components/ui/icon";
import { cn, formatDecimal } from "@/lib/format";
import { ANSWER_OPTIONS, CHOICE_VALUE } from "@/modules/diagnostic/scale";
import {
  BAND_HIGH,
  BAND_MODERATE,
  INTERMEDIATE_THRESHOLD,
  LEAN_MODERATE,
  LEAN_STRONG,
  MIN_OVERLAP_FOR_PROFILE,
  MIN_VALID_PER_DIMENSION,
  PROXIMITY_ZERO_DISTANCE,
  leanOf,
} from "@/modules/diagnostic/scoring";
import { ProximityRing, RangeTrack, scalePosition, signedScore } from "./result-visuals";

// The scoring method in four drawn steps, with example numbers computed from the
// same constants as the real calculation (modules/diagnostic/scoring.ts).

const POINTS_PER_TENTH = Math.round(10 / PROXIMITY_ZERO_DISTANCE);
const points = (distance: number) => Math.round(Math.max(0, 1 - distance / PROXIMITY_ZERO_DISTANCE) * 100);
const percent = (value: number) => Math.round(value * 100);

function ExampleLabel() {
  return <span className="mb-2 block text-left text-[0.6875rem] font-semibold uppercase tracking-wider text-ink-soft">Exemplo</span>;
}

function AnswersVisual() {
  const valued = ANSWER_OPTIONS.filter((option) => CHOICE_VALUE[option.value] !== null);
  return (
    <div className="w-full">
      <ol className="flex items-center justify-between gap-1" aria-label="Valor de cada resposta">
        {valued.map((option) => {
          const value = CHOICE_VALUE[option.value] ?? 0;
          return (
            <li key={option.value}>
              <span
                aria-hidden="true"
                className={cn(
                  "inline-flex h-9 w-9 items-center justify-center rounded-full bg-surface text-meta font-semibold tabular-nums ring-1",
                  value === 0 ? "text-ink-soft ring-line" : "text-ink ring-control/60",
                )}
              >
                {value > 0 ? `+${value}` : signedScore(value, null)}
              </span>
              <span className="sr-only">
                {option.label}: {signedScore(value, null)}
              </span>
            </li>
          );
        })}
      </ol>
      <div className="mt-1.5 flex justify-between gap-2 text-[0.6875rem] leading-4 text-ink-soft" aria-hidden="true">
        <span>Discordo totalmente</span>
        <span className="text-right">Concordo totalmente</span>
      </div>
      <p className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-dashed border-control px-2.5 py-0.5 text-label text-ink-soft">
        <Icon name="close" size={12} /> “Não sei” fica de fora
      </p>
    </div>
  );
}

const LEVEL_LIMITS = [-LEAN_STRONG, -LEAN_MODERATE, -INTERMEDIATE_THRESHOLD, INTERMEDIATE_THRESHOLD, LEAN_MODERATE, LEAN_STRONG];
const LEVEL_NAME = { INTERMEDIATE: "posição intermediária", LIGHT: "inclinação leve", MODERATE: "inclinação moderada", STRONG: "inclinação forte" } as const;
const LEVEL_SPAN = {
  INTERMEDIATE: [-INTERMEDIATE_THRESHOLD, INTERMEDIATE_THRESHOLD],
  LIGHT: [INTERMEDIATE_THRESHOLD, LEAN_MODERATE],
  MODERATE: [LEAN_MODERATE, LEAN_STRONG],
  STRONG: [LEAN_STRONG, 1],
} as const;

function ScoreVisual() {
  const example = 0.5;
  const lean = leanOf(example);
  const [start, end] = LEVEL_SPAN[lean.level];
  const [from, to] = lean.side === "NEGATIVE" ? [-end, -start] : [start, end];
  return (
    <div className="w-full">
      <ExampleLabel />
      <div className="flex items-center justify-center gap-2 text-meta" aria-hidden="true">
        <span className="inline-flex flex-col items-center leading-tight">
          <span className="border-b border-ink/60 px-1 pb-0.5">soma das respostas</span>
          <span className="px-1 pt-0.5">máximo possível</span>
        </span>
        <span className="text-ink-soft">=</span>
        <span className="rounded-full bg-action px-2 py-0.5 font-semibold tabular-nums text-white">{signedScore(example)}</span>
      </div>
      <div className="relative mt-4 h-2.5 rounded-full bg-track" aria-hidden="true">
        <span className="absolute inset-y-0 rounded-full bg-action/25" style={{ left: scalePosition(from), width: `${((to - from) / 2) * 100}%` }} />
        {LEVEL_LIMITS.map((limit) => (
          <span key={limit} className="absolute inset-y-0 w-0.5 -translate-x-1/2 bg-surface" style={{ left: scalePosition(limit) }} />
        ))}
        <span
          className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-surface bg-ink shadow-[0_0_0_1px_var(--color-ink)]"
          style={{ left: scalePosition(example) }}
        />
      </div>
      <div className="mt-1 flex justify-between text-[0.6875rem] leading-4 text-ink-soft" aria-hidden="true">
        <span>−1</span>
        <span>0</span>
        <span>+1</span>
      </div>
      <p className="mt-1 text-label font-semibold text-action">
        {signedScore(example)}: {LEVEL_NAME[lean.level]}
      </p>
    </div>
  );
}

function RangeVisual() {
  const range = { min: 0.1, max: 0.6 };
  const examples = [0.35, 0.75].map((score) => {
    const distance = score < range.min ? range.min - score : score > range.max ? score - range.max : 0;
    return { score, distance, points: points(distance), caption: distance === 0 ? "dentro da faixa" : `${formatDecimal(distance, 2)} fora da faixa` };
  });
  return (
    <div className="w-full">
      <ExampleLabel />
      <ul className="flex flex-col gap-3" aria-label="Pontos em uma dimensão">
        {examples.map((example) => (
          <li key={example.score} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
            <div>
              <RangeTrack score={example.score} min={range.min} max={range.max} inside={example.distance === 0} showGap />
              <span className={cn("mt-1 block text-left text-[0.6875rem] leading-4", example.distance === 0 ? "font-semibold text-action" : "text-ink-soft")}>
                {example.caption}
              </span>
            </div>
            <span
              className={cn(
                "inline-flex min-w-[3.25rem] items-baseline justify-center gap-1 rounded-full px-2 py-0.5 text-meta font-semibold tabular-nums",
                example.distance === 0 ? "bg-action text-white" : "bg-sand text-sand-ink",
              )}
            >
              {example.points}
              <span className="text-[0.6875rem] opacity-80">pts</span>
            </span>
            <span className="sr-only">
              Posição {example.caption}: {example.points} pontos.
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function AverageVisual() {
  const parts = [100, 100, points(0.15)];
  const average = Math.round(parts.reduce((sum, p) => sum + p, 0) / parts.length);
  return (
    <div className="w-full">
      <ExampleLabel />
      <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-2">
        <p className="flex items-center gap-1 text-meta" aria-hidden="true">
          <span className="text-ink-soft">(</span>
          {parts.map((p, index) => (
            <span key={index} className="inline-flex items-center gap-1">
              {index > 0 ? <span className="text-ink-soft">+</span> : null}
              <span className="rounded-[6px] bg-surface px-1.5 py-0.5 font-semibold tabular-nums ring-1 ring-line">{p}</span>
            </span>
          ))}
          <span className="text-ink-soft">) ÷ {parts.length} =</span>
        </p>
        <ProximityRing points={average} size={56} stroke={6}>
          <span className="text-meta font-semibold tabular-nums text-ink">{average}</span>
        </ProximityRing>
        <span className="sr-only">
          Média de {parts.join(", ")}: {average} de 100.
        </span>
      </div>
      <ul className="mt-3 flex flex-wrap justify-center gap-1.5 text-label font-semibold" aria-label="Faixas de proximidade">
        <li className="rounded-full bg-action px-2 py-0.5 text-white">Alta: {percent(BAND_HIGH)} ou mais</li>
        <li className="rounded-full bg-lilac px-2 py-0.5 text-lilac-ink">Moderada: {percent(BAND_MODERATE)} ou mais</li>
        <li className="rounded-full bg-line-soft px-2 py-0.5 text-ink-soft">Baixa: abaixo de {percent(BAND_MODERATE)}</li>
      </ul>
    </div>
  );
}

const STEPS: Array<{ icon: IconName; tone: string; title: string; text: ReactNode; visual: ReactNode }> = [
  {
    icon: "check",
    tone: "bg-mint text-mint-ink",
    title: "Respostas viram números",
    text: "Cada resposta vale de −2 a +2, no sentido da situação: concordar pode puxar para um polo ou para o outro. “Não sei” não conta como posição.",
    visual: <AnswersVisual />,
  },
  {
    icon: "scale",
    tone: "bg-blue text-blue-ink",
    title: "Cada dimensão ganha um escore",
    text: `A soma das respostas dividida pelo máximo possível vai de −1 a +1, com pelo menos ${MIN_VALID_PER_DIMENSION} respostas válidas. A distância do centro dá o nível: intermediária abaixo de ${formatDecimal(INTERMEDIATE_THRESHOLD)}, leve até ${formatDecimal(LEAN_MODERATE)}, moderada até ${formatDecimal(LEAN_STRONG)} e forte a partir daí.`,
    visual: <ScoreVisual />,
  },
  {
    icon: "target",
    tone: "bg-lilac text-lilac-ink",
    title: "As faixas viram pontos",
    text: `Cada corrente tem uma faixa de referência por dimensão, documentada com fontes. Dentro dela, 100 pontos; fora, ${POINTS_PER_TENTH} a menos a cada 0,1 de distância.`,
    visual: <RangeVisual />,
  },
  {
    icon: "layers",
    tone: "bg-sand text-sand-ink",
    title: "A média dá a proximidade",
    text: `A proximidade com cada corrente é a média das dimensões comparadas, no mínimo ${MIN_OVERLAP_FOR_PROFILE}. Não é probabilidade nem diagnóstico.`,
    visual: <AverageVisual />,
  },
];

/** How the scores are computed, as a drawn flow: vertical on small screens, horizontal from lg, with the parts of each step aligned across columns. */
export function ScoreMethod() {
  return (
    <section aria-labelledby="calculo" className="mt-12 scroll-mt-24">
      <div className="flex items-center gap-3">
        <span aria-hidden="true" className="inline-flex h-11 w-11 flex-none items-center justify-center rounded-full bg-blue text-blue-ink">
          <Icon name="scale" size={22} />
        </span>
        <h2 id="calculo" className="text-h2 font-semibold">
          Como os escores são calculados
        </h2>
      </div>
      <p className="mt-2 max-w-3xl text-body text-ink-soft">
        Um resumo do método, com números de exemplo. Nos cartões abaixo, cada dimensão mostra a sua própria conta; o método completo está em{" "}
        <Link href="/fontes-e-metodo#questionario" className="text-link">
          Fontes e método
        </Link>
        .
      </p>
      <ol className="surface-card mt-5 flex flex-col items-center px-5 py-8 md:px-8 md:py-10 lg:grid lg:grid-cols-4 lg:grid-rows-[auto_auto_auto_1fr] lg:items-start lg:gap-x-6">
        {STEPS.map((step, index) => (
          <li key={step.title} className="relative flex w-full max-w-sm flex-col items-center text-center lg:row-span-4 lg:grid lg:max-w-none lg:grid-rows-subgrid lg:justify-items-center">
            <span aria-hidden="true" className={cn("inline-flex h-16 w-16 items-center justify-center rounded-full", step.tone)}>
              <Icon name={step.icon} size={28} />
            </span>
            <h3 className="mt-4 text-lead font-semibold">{step.title}</h3>
            <div className="mt-4 flex w-full items-center rounded-card bg-paper p-3.5 lg:self-stretch">{step.visual}</div>
            <p className="mt-3 text-meta text-ink-soft">{step.text}</p>
            {index < STEPS.length - 1 ? (
              <>
                <span aria-hidden="true" className="my-4 flex h-10 flex-col items-center lg:hidden">
                  <span className="w-0.5 flex-1 rounded-full bg-action/40" />
                  <Icon name="chevronDown" size={18} className="-mt-2 text-action" />
                </span>
                {/* From 44 px right of this icon's center to 44 px left of the next one (columns are 1.5rem apart). */}
                <span aria-hidden="true" className="absolute top-8 right-[calc(-50%_+_1.25rem)] left-[calc(50%_+_2.75rem)] hidden -translate-y-1/2 items-center lg:flex">
                  <span className="h-0.5 flex-1 rounded-full bg-action/40" />
                  <Icon name="chevronRight" size={18} className="-ml-2 text-action" />
                </span>
              </>
            ) : null}
          </li>
        ))}
      </ol>
      <p className="mt-3 flex items-start gap-2 text-meta text-ink-soft">
        <Icon name="info" size={16} className="mt-0.5 flex-none" />
        O cálculo é sempre o mesmo para todas as pessoas e não usa inteligência artificial. Leituras, exercícios e fóruns não mudam o resultado.
      </p>
    </section>
  );
}
