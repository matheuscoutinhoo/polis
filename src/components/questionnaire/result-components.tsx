import { Badge } from "@/components/ui/badge";
import { Icon } from "@/components/ui/icon";
import { cn, formatDecimal } from "@/lib/format";
import { DIMENSION_BY_KEY, type Dimension } from "@/modules/diagnostic/dimensions";
import { QUESTION_BY_ID } from "@/modules/diagnostic/question-bank";
import { ANSWER_LABEL } from "@/modules/diagnostic/scale";
import {
  INTERMEDIATE_THRESHOLD,
  LEAN_MODERATE,
  LEAN_STRONG,
  MIN_VALID_PER_DIMENSION,
  answerBreakdown,
  leanOf,
  type AffinityBand,
  type AnswerBreakdown,
  type DimensionResult,
  type LeanLevel,
} from "@/modules/diagnostic/scoring";
import { DIMENSION_ICON, scalePosition, signedScore } from "./result-visuals";

export { proximityPoints, scalePosition, signedScore } from "./result-visuals";

export function joinList(items: string[]) {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")} e ${items.at(-1)}`;
}

export const LEVEL_LABEL: Record<LeanLevel, string> = {
  INTERMEDIATE: "Posição intermediária",
  LIGHT: "Inclinação leve",
  MODERATE: "Inclinação moderada",
  STRONG: "Inclinação forte",
};

/** The reading of a dimension in words: level and pole. */
export function leanText(result: DimensionResult, dimension: Dimension = DIMENSION_BY_KEY[result.key]): string {
  if (result.status !== "OK" || result.score === null) return "Respostas válidas insuficientes";
  if (result.pattern === "MIXED") return "Posições divididas";
  const lean = leanOf(result.score);
  if (!lean.side) return LEVEL_LABEL.INTERMEDIATE;
  const pole = lean.side === "POSITIVE" ? dimension.positivePole : dimension.negativePole;
  return `${LEVEL_LABEL[lean.level]} para “${pole.toLowerCase()}”`;
}

// Level limits on each side of the scale; the band of the current level is highlighted.
const LEVEL_LIMITS = [-LEAN_STRONG, -LEAN_MODERATE, -INTERMEDIATE_THRESHOLD, INTERMEDIATE_THRESHOLD, LEAN_MODERATE, LEAN_STRONG];
const LEVEL_SPAN: Record<LeanLevel, [number, number]> = {
  INTERMEDIATE: [-INTERMEDIATE_THRESHOLD, INTERMEDIATE_THRESHOLD],
  LIGHT: [INTERMEDIATE_THRESHOLD, LEAN_MODERATE],
  MODERATE: [LEAN_MODERATE, LEAN_STRONG],
  STRONG: [LEAN_STRONG, 1],
};

function levelBand(score: number): [number, number] {
  const lean = leanOf(score);
  const [from, to] = LEVEL_SPAN[lean.level];
  return lean.side === "NEGATIVE" ? [-to, -from] : [from, to];
}

function ScoreScale({ score, dimension }: { score: number; dimension: Dimension }) {
  const [from, to] = levelBand(score);
  return (
    <div>
      <div className="relative h-3 rounded-full bg-track" aria-hidden="true">
        <span className="absolute inset-y-0 rounded-full bg-action/25" style={{ left: scalePosition(from), width: `${((to - from) / 2) * 100}%` }} />
        {LEVEL_LIMITS.map((limit) => (
          <span key={limit} className="absolute inset-y-0 w-0.5 -translate-x-1/2 bg-surface" style={{ left: scalePosition(limit) }} />
        ))}
        <span
          className="absolute top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-surface bg-ink shadow-[0_0_0_1px_var(--color-ink)]"
          style={{ left: scalePosition(score) }}
        />
      </div>
      <div className="mt-2 flex justify-between gap-4 text-meta text-ink-soft" aria-hidden="true">
        <span className="max-w-[45%]">{dimension.negativePole}</span>
        <span className="max-w-[45%] text-right">{dimension.positivePole}</span>
      </div>
      <p className="sr-only">
        Escore {signedScore(score)}, numa escala de −1 ({dimension.negativePole}) a +1 ({dimension.positivePole}).
      </p>
    </div>
  );
}

function AnswerSplit({ breakdown, dimension }: { breakdown: AnswerBreakdown; dimension: Dimension }) {
  const parts = [
    { key: "negative", count: breakdown.towardNegative, label: `para “${dimension.negativeShort}”`, bar: "bg-ink/70" },
    { key: "neutral", count: breakdown.neutral, label: breakdown.neutral === 1 ? "neutra" : "neutras", bar: "bg-control/45" },
    { key: "positive", count: breakdown.towardPositive, label: `para “${dimension.positiveShort}”`, bar: "bg-ink/70" },
  ];
  const outside = breakdown.unknown + breakdown.missing;
  return (
    <div>
      <p className="text-meta font-semibold text-ink">Como suas respostas se dividiram</p>
      <div className="mt-2 flex h-2.5 gap-0.5 overflow-hidden rounded-full bg-track" aria-hidden="true">
        {parts
          .filter((part) => part.count > 0)
          .map((part) => (
            <span key={part.key} className={cn("h-full basis-0", part.bar)} style={{ flexGrow: part.count }} />
          ))}
      </div>
      <ul className="mt-2 grid grid-cols-3 gap-2 text-meta">
        {parts.map((part, index) => (
          <li key={part.key} className={cn(index === 1 && "text-center", index === 2 && "text-right")}>
            <span className="block text-lead font-semibold tabular-nums text-ink">{part.count}</span>
            <span className="block text-ink-soft">{part.label}</span>
          </li>
        ))}
      </ul>
      {outside ? (
        <p className="mt-1 text-meta text-ink-soft">
          {[breakdown.unknown ? `${breakdown.unknown} “Não sei”` : "", breakdown.missing ? `${breakdown.missing} sem resposta` : ""].filter(Boolean).join(" e ")}{" "}
          {outside === 1 ? "fica" : "ficam"} fora do cálculo.
        </p>
      ) : null}
    </div>
  );
}

function AnswerDetails({ result, dimension }: { result: DimensionResult; dimension: Dimension }) {
  const groups = [
    { title: `Para “${dimension.negativeShort}”`, items: result.contributions.filter((c) => c.directed !== null && c.directed < 0) },
    { title: "Neutras", items: result.contributions.filter((c) => c.directed === 0) },
    { title: `Para “${dimension.positiveShort}”`, items: result.contributions.filter((c) => c.directed !== null && c.directed > 0) },
    { title: "Fora do cálculo", items: result.contributions.filter((c) => c.directed === null) },
  ].filter((group) => group.items.length > 0);
  const valid = result.contributions.filter((c) => c.directed !== null);
  const weightOf = (id: string) => QUESTION_BY_ID.get(id)?.weight ?? 1;
  const sum = valid.reduce((total, c) => total + (c.directed ?? 0) * weightOf(c.questionId), 0);
  const max = valid.reduce((total, c) => total + 2 * weightOf(c.questionId), 0);
  return (
    <details className="border-t border-line-soft pt-3">
      <summary className="details-summary flex min-h-[44px] items-center justify-between font-semibold text-action">
        <span>Ver cada resposta e o cálculo</span>
        <Icon name="chevronDown" size={18} className="details-chevron" />
      </summary>
      <div className="mt-2 flex flex-col gap-4">
        {groups.map((group) => (
          <div key={group.title}>
            <p className="text-label font-semibold uppercase tracking-wider text-ink-soft">
              {group.title} · {group.items.length}
            </p>
            <ul className="mt-1 flex flex-col divide-y divide-line-soft text-meta">
              {group.items.map((c) => (
                <li key={c.questionId} className="py-2">
                  <p className="font-semibold">{QUESTION_BY_ID.get(c.questionId)?.title ?? "Situação"}</p>
                  <p className="text-ink-soft">{c.choice ? ANSWER_LABEL[c.choice] : "Sem resposta"}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
        {result.score !== null && max > 0 ? (
          <p className="rounded-card bg-paper px-3 py-2 text-meta text-ink-soft">
            Cada resposta vale de −2 a +2 no sentido da situação. Soma das {valid.length} respostas válidas: <strong className="text-ink">{signedScore(sum, null)}</strong>, de um
            máximo de ±{formatDecimal(max)}. Escore: {signedScore(sum, null)} ÷ {formatDecimal(max)} = <strong className="text-ink">{signedScore(result.score)}</strong>, numa escala de −1 a +1.
          </p>
        ) : null}
      </div>
    </details>
  );
}

/**
 * One dimension: the level in words, the position on a neutral scale, how the answers split and each answer.
 * The card spans five rows of the parent grid (subgrid), so each part lines up with the card beside it.
 */
export function DimensionScale({ result }: { result: DimensionResult }) {
  const dimension = DIMENSION_BY_KEY[result.key];
  return (
    <article className="surface-card row-span-5 grid scroll-mt-24 grid-rows-subgrid gap-y-4 p-5 md:p-6" aria-labelledby={`dim-${result.key}`}>
      <div className="flex items-start gap-3">
        <span aria-hidden="true" className="inline-flex h-11 w-11 flex-none items-center justify-center rounded-full bg-selected text-action">
          <Icon name={DIMENSION_ICON[result.key]} size={22} />
        </span>
        <div className="min-w-0">
          <h3 id={`dim-${result.key}`} className="scroll-mt-24 text-h3 font-semibold">
            {dimension.title}
          </h3>
          <Badge tone={result.status === "OK" ? "mint" : "warning"} className="mt-2">
            {result.validCount} de {result.total} respostas válidas
          </Badge>
        </div>
      </div>
      <p className="text-lead font-semibold text-ink">{leanText(result, dimension)}</p>
      {result.status === "OK" && result.score !== null ? (
        <ScoreScale score={result.score} dimension={dimension} />
      ) : (
        <p className="text-body">Com menos de {MIN_VALID_PER_DIMENSION} respostas válidas, esta dimensão não entra no cálculo das afinidades.</p>
      )}
      <div>
        <AnswerSplit breakdown={answerBreakdown(result)} dimension={dimension} />
        {result.tension ? (
          <p className="mt-4 rounded-card bg-sand px-4 py-3 text-meta">
            <span className="font-semibold text-sand-ink">Respostas firmes nas duas direções.</span> {result.tension.towardPositive.length} respostas moderadas ou
            fortes foram para “{dimension.positiveShort}” e {result.tension.towardNegative.length} para “{dimension.negativeShort}”. Combinar posições em temas diferentes é
            comum e não indica erro.
          </p>
        ) : null}
      </div>
      <AnswerDetails result={result} dimension={dimension} />
    </article>
  );
}

export const BAND_LABEL: Record<AffinityBand, string> = { HIGH: "Proximidade alta", MODERATE: "Proximidade moderada", LOW: "Proximidade baixa" };
