import type { ReactNode } from "react";
import { Icon } from "@/components/ui/icon";

type ComparisonItem = { label: string; heading: string; body: ReactNode; footer?: ReactNode };

/**
 * Argument comparison with equal visual weight: same card, color, size and
 * structure for every position. On mobile the items stack in the disclosed
 * editorial order.
 */
export function ArgumentComparison({
  title,
  intro,
  orderNote,
  items,
  headingLevel: Heading = "h3",
  showIcon = true,
}: {
  title: string;
  intro?: ReactNode;
  orderNote: string;
  items: ComparisonItem[];
  headingLevel?: "h2" | "h3";
  /** Off when the surrounding section already shows the same icon. */
  showIcon?: boolean;
}) {
  return (
    <section className="my-8" aria-label={title}>
      <div className="flex items-center gap-3">
        {showIcon ? (
          <span aria-hidden="true" className="inline-flex h-9 w-9 flex-none items-center justify-center rounded-full bg-line-soft text-ink">
            <Icon name="scale" size={18} />
          </span>
        ) : null}
        <Heading className="text-h3 font-semibold">{title}</Heading>
      </div>
      {intro ? <div className="mt-2 text-body text-ink-soft">{intro}</div> : null}
      <div className={`mt-4 grid gap-4 ${items.length > 2 ? "md:grid-cols-2 xl:grid-cols-3" : "md:grid-cols-2"}`}>
        {items.map((item) => (
          <article key={item.label + item.heading} className="surface-card flex flex-col p-5 md:p-6">
            {item.label ? <p className="mb-3 eyebrow">{item.label}</p> : null}
            <p className="text-h3 font-semibold">{item.heading}</p>
            <div className="mt-3 flex-1 text-body">{item.body}</div>
            {item.footer ? <div className="mt-4 border-t border-line-soft pt-3 text-meta text-ink-soft">{item.footer}</div> : null}
          </article>
        ))}
      </div>
      <p className="mt-3 text-meta text-ink-soft">
        <span className="font-semibold">Ordem de apresentação:</span> {orderNote} A mesma estrutura visual não significa que as posições tenham o mesmo grau de evidência.
      </p>
    </section>
  );
}
