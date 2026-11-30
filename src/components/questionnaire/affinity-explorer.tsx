"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { Icon } from "@/components/ui/icon";
import { cn, formatDecimal } from "@/lib/format";
import type { DimensionKey } from "@/modules/diagnostic/dimensions";
import { DIMENSION_ICON, ProximityDots, ProximityRing, RangeTrack, scalePosition, signedScore } from "./result-visuals";

export type ExplorerDimension = {
  key: DimensionKey;
  title: string;
  shortTitle: string;
  negativeShort: string;
  positiveShort: string;
  /** Null when the dimension has too few valid answers. */
  userScore: number | null;
  /** The reading in words ("Inclinação moderada para …"). */
  reading: string;
};

export type ExplorerCurrent = {
  key: string;
  name: string;
  summary: string;
  points: number | null;
  bandLabel: string | null;
  rank: number | null;
  tied: boolean;
  limited: boolean;
  closest: boolean;
  inside: number;
  compared: number;
  /** Reference range per dimension; distance/proximity are null when that dimension was not compared. */
  ranges: Array<{ key: DimensionKey; min: number; max: number; inference: boolean; distance: number | null; proximity: number | null }>;
  moduleHref: string;
  sourcesHref: string;
};

type View = "correntes" | "dimensoes";

/**
 * The reference currents, explorable two ways: one card per current (open a card to
 * see the comparison in each dimension) or one dimension at a time, with every
 * current's range on the same scale as the person's position.
 */
export function AffinityExplorer({ currents, dimensions, pointsPerTenth }: { currents: ExplorerCurrent[]; dimensions: ExplorerDimension[]; pointsPerTenth: number }) {
  const [view, setView] = useState<View>("correntes");
  return (
    <div>
      <div role="group" aria-label="Como explorar as correntes" className="inline-flex rounded-full border border-line bg-surface p-1">
        {(
          [
            ["correntes", "Por corrente", "grid"],
            ["dimensoes", "Por dimensão", "scale"],
          ] as const
        ).map(([value, label, icon]) => (
          <button
            key={value}
            type="button"
            aria-pressed={view === value}
            onClick={() => setView(value)}
            className={cn(
              "inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 text-meta font-semibold transition-colors focus-visible:outline-none focus-visible:shadow-[inset_0_0_0_2px_var(--color-action)]",
              view === value ? "bg-action text-white" : "text-ink-soft hover:text-ink",
            )}
          >
            <Icon name={icon} size={16} />
            {label}
          </button>
        ))}
      </div>
      <div className="mt-5">
        {view === "correntes" ? (
          <CurrentCards currents={currents} dimensions={dimensions} pointsPerTenth={pointsPerTenth} />
        ) : (
          <DimensionLens currents={currents} dimensions={dimensions} />
        )}
      </div>
    </div>
  );
}

function rankLabel(current: ExplorerCurrent) {
  if (current.rank === null) return null;
  return current.tied ? `${current.rank}ª · empate` : `${current.rank}ª`;
}

function CurrentCards({ currents, dimensions, pointsPerTenth }: { currents: ExplorerCurrent[]; dimensions: ExplorerDimension[]; pointsPerTenth: number }) {
  const [open, setOpen] = useState<string | null>(null);
  const baseId = useId();
  const byKey = new Map(dimensions.map((d) => [d.key, d]));
  return (
    <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {currents.map((current) => {
        const expanded = open === current.key;
        const buttonId = `${baseId}-${current.key}-botao`;
        const panelId = `${baseId}-${current.key}-detalhe`;
        const rank = rankLabel(current);
        return (
          <li
            key={current.key}
            className={cn(
              "explorer-card relative overflow-hidden rounded-card border bg-surface",
              expanded ? "border-action shadow-[var(--shadow-lift)] sm:col-span-2 lg:col-span-3" : "border-line",
            )}
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => setOpen(expanded ? null : current.key)}
                className="group flex w-full items-center gap-4 rounded-card p-4 text-left focus-visible:outline-none focus-visible:shadow-[inset_0_0_0_2px_var(--color-action)]"
              >
                <ProximityRing points={current.points} size={64} stroke={6} tone={current.closest ? "action" : current.points !== null && current.points >= 70 ? "lilac" : "muted"}>
                  <span className="text-lead font-semibold tabular-nums text-ink">{current.points ?? "—"}</span>
                </ProximityRing>
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className="text-lead font-semibold text-ink">{current.name}</span>
                    {current.closest ? <span className="rounded-full bg-action px-2 py-0.5 text-label font-semibold text-white">Mais próxima</span> : null}
                  </span>
                  <span className="mt-0.5 block text-meta text-ink-soft">
                    {current.points !== null ? `${current.bandLabel} · ${current.points} de 100` : "Comparação indisponível"}
                  </span>
                  {current.compared ? (
                    <span className="mt-1.5 flex items-center gap-2 text-label text-ink-soft">
                      <ProximityDots
                        items={current.ranges.map((r) => ({ key: r.key, label: byKey.get(r.key)?.shortTitle ?? r.key, proximity: r.proximity, distance: r.distance }))}
                      />
                      <span>
                        {current.inside} de {current.compared} na faixa
                      </span>
                    </span>
                  ) : null}
                </span>
                <span className="flex flex-none flex-col items-end gap-2 self-stretch">
                  {rank ? <span className="rounded-full bg-lilac px-2 py-0.5 text-label font-semibold text-lilac-ink tabular-nums">{rank}</span> : <span />}
                  <span className="mt-auto inline-flex h-8 w-8 items-center justify-center rounded-full bg-paper text-action transition-colors group-hover:bg-selected">
                    <Icon name="chevronDown" size={18} className={cn("transition-transform duration-200", expanded && "rotate-180")} />
                  </span>
                </span>
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!expanded} className="explorer-detail border-t border-line-soft px-4 pt-4 pb-5 md:px-5">
              {expanded ? <CurrentDetail current={current} byKey={byKey} pointsPerTenth={pointsPerTenth} /> : null}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

function distanceText(distance: number | null) {
  if (distance === null) return "sem respostas suficientes";
  return distance === 0 ? "dentro da faixa" : `a ${formatDecimal(distance, 2)} da faixa`;
}

function CurrentDetail({
  current,
  byKey,
  pointsPerTenth,
}: {
  current: ExplorerCurrent;
  byKey: Map<DimensionKey, ExplorerDimension>;
  pointsPerTenth: number;
}) {
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
      <div>
        <p className="text-body text-ink">{current.summary}</p>
        {current.limited ? <p className="mt-2 text-meta text-ink-soft">Comparação limitada: a corrente tem faixa definida em poucas dimensões.</p> : null}
        <div className="mt-4 flex flex-wrap gap-2">
          <Link href={current.moduleHref} className="btn btn-primary">
            <Icon name="book" size={18} /> Estudar {current.name}
          </Link>
          <Link href={current.sourcesHref} className="btn btn-secondary">
            <Icon name="document" size={18} /> Faixas e fontes
          </Link>
        </div>
        <p className="mt-4 text-meta text-ink-soft">
          Em cada dimensão, a proximidade é 100 quando o seu escore está dentro da faixa da corrente e cai {pointsPerTenth} pontos a cada 0,1 de distância. A
          proximidade com a corrente é a média das dimensões comparadas. Não é probabilidade nem medida de precisão.
        </p>
      </div>
      <ul className="flex flex-col gap-4" aria-label={`Comparação com ${current.name} por dimensão`}>
        {current.ranges.map((range) => {
          const dimension = byKey.get(range.key);
          if (!dimension) return null;
          const compared = range.distance !== null;
          return (
            <li key={range.key}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 text-meta">
                <span className="inline-flex items-center gap-1.5 font-semibold text-ink">
                  <Icon name={DIMENSION_ICON[range.key]} size={15} className="text-action" />
                  {dimension.shortTitle}
                </span>
                <span className={cn(range.distance === 0 ? "font-semibold text-action" : "text-ink-soft")}>
                  {distanceText(range.distance)}
                  {compared && range.proximity !== null ? <span className="tabular-nums"> · {Math.round(range.proximity * 100)}</span> : null}
                </span>
              </div>
              <RangeTrack
                className="mt-2"
                score={compared ? dimension.userScore : null}
                min={range.min}
                max={range.max}
                inside={range.distance === 0}
                inference={range.inference}
              />
              <div className="mt-1 flex justify-between gap-3 text-label text-ink-soft" aria-hidden="true">
                <span>{dimension.negativeShort}</span>
                <span>{dimension.positiveShort}</span>
              </div>
              <p className="sr-only">
                {compared && dimension.userScore !== null ? `Seu escore ${signedScore(dimension.userScore)}; ` : "Dimensão fora da comparação; "}
                faixa da corrente de {signedScore(range.min)} a {signedScore(range.max)}.
              </p>
              {range.inference ? <p className="mt-1 text-label text-ink-soft">Faixa baseada em inferência editorial explicitada.</p> : null}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function DimensionLens({ currents, dimensions }: { currents: ExplorerCurrent[]; dimensions: ExplorerDimension[] }) {
  const [selected, setSelected] = useState<DimensionKey>(() => (dimensions.find((d) => d.userScore !== null) ?? dimensions[0]).key);
  const titleId = useId();
  const dimension = dimensions.find((d) => d.key === selected) ?? dimensions[0];
  const score = dimension.userScore;
  return (
    <div>
      <div role="group" aria-label="Dimensão comparada" className="flex flex-wrap gap-2">
        {dimensions.map((d) => (
          <button key={d.key} type="button" aria-pressed={d.key === selected} onClick={() => setSelected(d.key)} className="chip gap-2">
            <Icon name={DIMENSION_ICON[d.key]} size={16} />
            {d.shortTitle}
          </button>
        ))}
      </div>
      <figure aria-labelledby={titleId} className="mt-4 rounded-panel border border-line bg-surface p-4 md:p-6">
        <figcaption>
          <h3 id={titleId} className="flex items-center gap-2 text-h3 font-semibold">
            <span aria-hidden="true" className="inline-flex h-9 w-9 flex-none items-center justify-center rounded-full bg-selected text-action">
              <Icon name={DIMENSION_ICON[dimension.key]} size={18} />
            </span>
            {dimension.title}
          </h3>
          <p className="mt-2 text-body text-ink-soft" aria-live="polite">
            Sua posição: <strong className="text-ink">{dimension.reading}</strong>
            {score !== null ? ` (${signedScore(score)})` : ""}.
          </p>
        </figcaption>
        <div className="mt-5 grid grid-cols-[7.5rem_minmax(0,1fr)] items-end gap-x-3 sm:grid-cols-[10.5rem_minmax(0,1fr)]">
          <span />
          <div className="relative h-7">
            <span className="absolute bottom-0 left-0 text-label text-ink-soft">{dimension.negativeShort}</span>
            <span className="absolute right-0 bottom-0 text-label text-ink-soft">{dimension.positiveShort}</span>
            {score !== null ? (
              <span
                aria-hidden="true"
                className="result-you-label absolute top-0 -translate-x-1/2 rounded-full bg-ink px-2 py-0.5 text-label font-semibold text-white"
                style={{ left: scalePosition(score) }}
              >
                Você
              </span>
            ) : null}
          </div>
        </div>
        <ul className="mt-1">
          {currents.map((current) => {
            const range = current.ranges.find((r) => r.key === dimension.key);
            const inside = range !== undefined && score !== null && score >= range.min && score <= range.max;
            return (
              <li key={current.key} className="grid grid-cols-[7.5rem_minmax(0,1fr)] items-center gap-x-3 sm:grid-cols-[10.5rem_minmax(0,1fr)]">
                <span className={cn("flex min-w-0 items-center gap-1.5 py-2 text-meta font-semibold", inside ? "text-action" : "text-ink")}>
                  {inside ? <Icon name="check" size={14} className="flex-none" /> : null}
                  <span className="truncate">{current.name}</span>
                </span>
                <span className="relative flex h-10 items-center">
                  {range ? (
                    <RangeTrack className="w-full" score={null} min={range.min} max={range.max} inside={inside} inference={range.inference} />
                  ) : (
                    <span className="w-full rounded-full border border-dashed border-line px-3 py-0.5 text-center text-label text-ink-soft">sem faixa de referência</span>
                  )}
                  {score !== null ? (
                    <span aria-hidden="true" className="result-you-line absolute inset-y-0 w-0.5 -translate-x-1/2 bg-ink/70" style={{ left: scalePosition(score) }} />
                  ) : null}
                </span>
                <span className="sr-only">
                  {range
                    ? `faixa de ${signedScore(range.min)} a ${signedScore(range.max)}${inside ? "; sua posição está dentro" : ""}${range.inference ? "; inferência editorial" : ""}`
                    : "sem faixa de referência nesta dimensão"}
                </span>
              </li>
            );
          })}
        </ul>
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-label text-ink-soft" aria-hidden="true">
          <span className="inline-flex items-center gap-2">
            <span className="h-2.5 w-6 rounded-full bg-lilac-ink/30" /> Faixa de referência
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-2.5 w-6 rounded-full bg-action/45" /> Sua posição está dentro
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="result-band-inference h-2.5 w-6 rounded-full bg-lilac-ink/30" /> Inferência editorial
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-3 w-0.5 bg-ink/70" /> Sua posição
          </span>
        </div>
        {score === null ? (
          <p className="mt-3 text-meta text-ink-soft">Sem respostas válidas suficientes nesta dimensão: ela fica fora das afinidades e sua posição não aparece.</p>
        ) : null}
      </figure>
    </div>
  );
}
