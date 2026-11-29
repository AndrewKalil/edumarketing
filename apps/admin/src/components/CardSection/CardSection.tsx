import type { CardSectionProps } from "./CardSection.types";

// Quiet section card for edit pages — replaces antd <Card title>.
// Consistent with Phase-1 card standards: brand-primary title with bottom border, no heavy shadow.
export const CardSection = (props: CardSectionProps) => {
  const { title, description, action, footer, children } = props;

  return (
    <section className="rounded-lg border border-[color:var(--color-line)] bg-[color:var(--color-white)]">
      <div className="flex items-center justify-between gap-3 border-b border-[color:var(--color-line)] px-6 py-4">
        <div className="min-w-0">
          <h2 className="m-0 text-sm font-semibold text-[color:var(--color-primary)]">{title}</h2>
          {description ? <p className="mt-0.5 m-0 text-xs text-[color:var(--color-muted)]">{description}</p> : null}
        </div>
        {action ? <div className="shrink-0">{action}</div> : null}
      </div>
      <div className="flex flex-col gap-5 px-6 py-5">{children}</div>
      {footer ? (
        <div className="border-t border-[color:var(--color-line)] px-6 py-3 text-sm text-[color:var(--color-muted)]">
          {footer}
        </div>
      ) : null}
    </section>
  );
};
