import type { CSSProperties, ReactNode } from "react";
import { Icon, type IconName } from "@/components/ui/icon";
import { cn, formatDecimal } from "@/lib/format";
import type { DimensionKey } from "@/modules/diagnostic/dimensions";

// Visual primitives of the questionnaire result, shared by server components and the
// interactive explorer (no data or server-only imports here).

/** Position of a −1..+1 value on a horizontal scale. */
export function scalePosition(value: number) {
  return `${Math.round(((Math.max(-1, Math.min(1, value)) + 1) / 2) * 1000) / 10}%`;
}

/** Number with its sign and a true minus sign; scores use two decimals, e.g. "+0,45" or "−0,20" (null: as is). */
export function signedScore(value: number, digits: number | null = 2) {
  if (value === 0) return "0";
  return `${value > 0 ? "+" : "−"}${formatDecimal(Math.abs(value), digits ?? undefined)}`;
}

/** Proximity on a 0 to 100 scale (it is computed from 0 to 1). */
export function proximityPoints(index: number) {
  return Math.round(index * 100);
}

export const DIMENSION_ICON: Record<DimensionKey, IconName> = {
  economia: "scale",
  liberdades: "shield",
  costumes: "layers",
  participacao: "community",
  socioambiental: "sprout",
};

const RING_TONE = {
  action: "var(--color-action)",
  lilac: "var(--color-lilac-ink)",
  sand: "var(--color-sand-ink)",
  muted: "var(--color-control)",
} as const;

export type RingTone = keyof typeof RING_TONE;

/**
 * Proximity (0 to 100) drawn as a ring that fills on first paint; the center shows
 * whatever the caller passes (usually the number). Decorative: callers state the
 * value in text.
 */
export function ProximityRing({
  points,
  size = 88,
  stroke = 8,
  tone = "action",
  track = "var(--color-track)",
  className,
  children,
}: {
  points: number | null;
  size?: number;
  stroke?: number;
  tone?: RingTone;
  track?: string;
  className?: string;
  children?: ReactNode;
}) {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const value = points === null ? 0 : Math.max(0, Math.min(100, points));
  const offset = circumference * (1 - value / 100);
  return (
    <span className={cn("relative inline-flex flex-none items-center justify-center", className)} style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true" className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={track} strokeWidth={stroke} />
        {points !== null && value > 0 ? (
          <circle
            className="result-ring"
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={RING_TONE[tone]}
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={`${circumference}px`}
            style={{ strokeDashoffset: `${offset}px`, "--ring-from": `${circumference}px` } as CSSProperties}
          />
        ) : null}
      </svg>
      <span className="absolute inset-0 flex flex-col items-center justify-center text-center leading-none">{children}</span>
    </span>
  );
}

/**
 * A −1..+1 scale with an optional reference range and the person's position.
 * Bands and marker move smoothly when their values change (dimension lens).
 */
export function RangeTrack({
  score,
  min,
  max,
  inside,
  inference,
  showGap,
  height = "h-2.5",
  className,
}: {
  score: number | null;
  min?: number | null;
  max?: number | null;
  inside?: boolean;
  inference?: boolean;
  /** Draws the distance between the position and the range when the position is outside it. */
  showGap?: boolean;
  height?: string;
  className?: string;
}) {
  const hasRange = min !== null && min !== undefined && max !== null && max !== undefined;
  const edge = hasRange && score !== null ? (score < min ? min : score > max ? max : null) : null;
  return (
    <div className={cn("relative rounded-full bg-track", height, className)} aria-hidden="true">
      <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-surface" />
      {hasRange ? (
        <span
          className={cn(
            "result-band absolute inset-y-0 rounded-full",
            inside ? "bg-action/45" : "bg-lilac-ink/30",
            inference && "result-band-inference",
          )}
          style={{ left: scalePosition(min), width: `${Math.max(1.5, ((max - min) / 2) * 100)}%` }}
        />
      ) : null}
      {showGap && edge !== null && score !== null ? (
        <span
          className="result-gap absolute top-1/2 h-0 -translate-y-1/2 border-t-2 border-dashed border-sand-ink"
          style={{ left: scalePosition(Math.min(score, edge)), width: `${(Math.abs(score - edge) / 2) * 100}%` }}
        />
      ) : null}
      {score !== null ? (
        <span
          className="result-marker absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-surface bg-ink shadow-[0_0_0_1px_var(--color-ink)]"
          style={{ left: scalePosition(score) }}
        />
      ) : null}
    </div>
  );
}

export type MatchRow = {
  key: DimensionKey;
  label: string;
  negativeShort: string;
  positiveShort: string;
  /** Null when the person has too few valid answers in this dimension. */
  userScore: number | null;
  min: number;
  max: number;
  /** Null when the dimension was not compared. */
  distance: number | null;
  proximity: number | null;
  inference: boolean;
};

/**
 * How the answers compare with a current, dimension by dimension: the current's range,
 * the person's position (and the gap when it falls outside), the points of each
 * dimension and the average that gives the proximity shown in the ring.
 */
export function DimensionMatch({
  name,
  rows,
  points,
  pointsPerTenth,
  limited,
  className,
}: {
  name: string;
  rows: MatchRow[];
  points: number | null;
  /** Points lost per 0.1 of distance to the range (from the scoring method). */
  pointsPerTenth: number;
  limited?: boolean;
  className?: string;
}) {
  const compared = rows.filter((r) => r.distance !== null && r.proximity !== null && r.userScore !== null);
  const inside = compared.filter((r) => r.distance === 0).length;
  const dimensionPoints = compared.map((r) => Math.round((r.proximity ?? 0) * 100));
  const average = dimensionPoints.length ? dimensionPoints.reduce((sum, p) => sum + p, 0) / dimensionPoints.length : null;
  const exact = average !== null && points !== null && Math.abs(average - points) < 0.001;
  return (
    <div className={cn("@container rounded-card p-4 md:p-5", className)}>
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <p className="text-label font-semibold uppercase tracking-wider text-ink-soft">Dimensão por dimensão</p>
        {compared.length ? (
          <p className="inline-flex items-center gap-2 text-meta font-semibold text-ink">
            <ProximityDots items={rows.map((r) => ({ key: r.key, label: r.label, proximity: r.proximity, distance: r.distance }))} />
            {inside} de {compared.length} dentro da faixa
          </p>
        ) : null}
      </div>
      <ul className="mt-3 flex flex-col divide-y divide-line-soft" aria-label={`Comparação com ${name} por dimensão`}>
        {rows.map((row) => {
          const isCompared = row.distance !== null && row.proximity !== null && row.userScore !== null;
          const within = isCompared && row.distance === 0;
          const dimensionPointsValue = isCompared ? Math.round((row.proximity ?? 0) * 100) : null;
          const caption = !isCompared
            ? "sem respostas suficientes"
            : within
              ? "dentro da faixa"
              : `${formatDecimal(row.distance ?? 0, 2)} fora da faixa`;
          return (
            <li
              key={row.key}
              className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 py-3 first:pt-0 last:pb-0 @md:grid-cols-[minmax(0,10rem)_minmax(0,1fr)_auto]"
            >
              <span className="flex min-w-0 items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className={cn(
                    "inline-flex h-8 w-8 flex-none items-center justify-center rounded-full",
                    within ? "bg-action text-white" : isCompared ? "bg-sand text-sand-ink" : "bg-line-soft text-ink-soft",
                  )}
                >
                  <Icon name={within ? "check" : DIMENSION_ICON[row.key]} size={15} />
                </span>
                <span className="min-w-0">
                  <span className="block text-meta font-semibold leading-tight text-ink">{row.label}</span>
                  <span className={cn("block text-label", within ? "font-semibold text-action" : "text-ink-soft")}>{caption}</span>
                </span>
              </span>
              <span className="col-start-2 row-start-1 justify-self-end @md:col-start-3">
                {dimensionPointsValue !== null ? (
                  <span
                    className={cn(
                      "inline-flex min-w-[3.5rem] items-baseline justify-center gap-1 rounded-full px-2.5 py-1 text-meta font-semibold tabular-nums",
                      within ? "bg-action text-white" : "bg-sand text-sand-ink",
                    )}
                  >
                    {dimensionPointsValue}
                    <span className="text-[0.6875rem] font-semibold opacity-80">pts</span>
                  </span>
                ) : (
                  <span className="text-label text-ink-soft">fora da conta</span>
                )}
              </span>
              <div className="col-span-2 @md:col-span-1 @md:col-start-2 @md:row-start-1">
                <RangeTrack score={isCompared ? row.userScore : null} min={row.min} max={row.max} inside={within} inference={row.inference} showGap />
                <div className="mt-1 flex justify-between gap-2 text-[0.6875rem] leading-4 text-ink-soft" aria-hidden="true">
                  <span>{row.negativeShort}</span>
                  <span className="text-right">{row.positiveShort}</span>
                </div>
              </div>
              <p className="sr-only">
                {isCompared && row.userScore !== null
                  ? `${row.label}: seu escore ${signedScore(row.userScore)}; faixa da corrente de ${signedScore(row.min)} a ${signedScore(row.max)}; ${caption}; ${dimensionPointsValue} pontos.`
                  : `${row.label}: faixa da corrente de ${signedScore(row.min)} a ${signedScore(row.max)}; sem respostas suficientes, fora da conta.`}
                {row.inference ? " Faixa baseada em inferência editorial explicitada." : ""}
              </p>
            </li>
          );
        })}
      </ul>
      {average !== null && points !== null ? (
        <div className="mt-3 border-t border-line-soft pt-3">
          <p className="text-label font-semibold uppercase tracking-wider text-ink-soft">Proximidade: média das dimensões</p>
          <p className="mt-2 flex flex-wrap items-center gap-x-1.5 gap-y-2 text-meta text-ink" aria-hidden="true">
            <span className="text-ink-soft">(</span>
            {dimensionPoints.map((p, index) => (
              <span key={`${index}-${p}`} className="inline-flex items-center gap-1.5">
                {index > 0 ? <span className="text-ink-soft">+</span> : null}
                <span className="rounded-[6px] bg-surface px-1.5 py-0.5 font-semibold tabular-nums ring-1 ring-line">{p}</span>
              </span>
            ))}
            <span className="text-ink-soft">)</span>
            <span className="text-ink-soft">÷ {dimensionPoints.length}</span>
            <span className="text-ink-soft">{exact ? "=" : "≈"}</span>
            <span className="rounded-full bg-action px-2.5 py-0.5 font-semibold tabular-nums text-white">{points}</span>
          </p>
          <p className="sr-only">
            Proximidade com {name}: média de {dimensionPoints.join(", ")} nas {dimensionPoints.length} dimensões comparadas, {exact ? "igual a" : "cerca de"} {points} de 100.
          </p>
          <p className="mt-2 text-label text-ink-soft">
            Dentro da faixa, 100 pontos; fora dela, {pointsPerTenth} a menos a cada 0,1 de distância.
            {rows.some((r) => r.inference) ? " Faixas listradas são inferências editoriais explicitadas." : ""}
            {limited ? " Comparação limitada: a corrente tem faixa definida em poucas dimensões." : ""}
          </p>
        </div>
      ) : null}
    </div>
  );
}

/** One dot per compared dimension: filled inside the current's range, half-filled when near, hollow when far. */
export function ProximityDots({ items, className }: { items: Array<{ key: string; label: string; proximity: number | null; distance: number | null }>; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1", className)} aria-hidden="true">
      {items.map((item) => {
        const state = item.distance === null ? "none" : item.distance === 0 ? "inside" : (item.proximity ?? 0) >= 0.5 ? "near" : "far";
        return (
          <span
            key={item.key}
            title={item.label}
            className={cn(
              "h-2.5 w-2.5 rounded-full border-2",
              state === "inside" && "border-action bg-action",
              state === "near" && "border-action bg-[linear-gradient(90deg,var(--color-action)_50%,transparent_50%)]",
              state === "far" && "border-control bg-surface",
              state === "none" && "border-dashed border-control bg-transparent",
            )}
          />
        );
      })}
    </span>
  );
}
