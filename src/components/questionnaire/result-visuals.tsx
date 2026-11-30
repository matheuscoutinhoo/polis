import type { CSSProperties, ReactNode } from "react";
import { type IconName } from "@/components/ui/icon";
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
  height = "h-2.5",
  className,
}: {
  score: number | null;
  min?: number | null;
  max?: number | null;
  inside?: boolean;
  inference?: boolean;
  height?: string;
  className?: string;
}) {
  const hasRange = min !== null && min !== undefined && max !== null && max !== undefined;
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
      {score !== null ? (
        <span
          className="result-marker absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-surface bg-ink shadow-[0_0_0_1px_var(--color-ink)]"
          style={{ left: scalePosition(score) }}
        />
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
