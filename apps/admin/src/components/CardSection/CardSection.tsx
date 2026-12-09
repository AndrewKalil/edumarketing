import type { CardSectionProps } from "./CardSection.types";

// Section on the white sheet for edit pages: 16px corners, no border, quiet heading (ticket 88).
export const CardSection = (props: CardSectionProps) => {
  const { title, description, action, footer, children } = props;

  return (
    <section className="rounded-[var(--radius-sheet)] bg-[color:var(--color-white)]">
      <div className="flex items-center justify-between gap-3 px-6 py-4">
        <div className="min-w-0">
          <h2 className="m-0 text-base font-semibold text-[color:var(--color-ink)]">{title}</h2>
          {description ? <p className="mt-0.5 m-0 text-xs text-[color:var(--color-muted)]">{description}</p> : null}
        </div>
        {action ? <div className="shrink-0">{action}</div> : null}
      </div>
      <div className="flex flex-col gap-5 px-6 pb-5">{children}</div>
      {footer ? (
        <div className="border-t border-[color:var(--color-row-line)] px-6 py-3 text-sm text-[color:var(--color-muted)]">
          {footer}
        </div>
      ) : null}
    </section>
  );
};
