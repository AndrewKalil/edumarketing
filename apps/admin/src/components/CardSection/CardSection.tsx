import type { CardSectionProps } from "./CardSection.types";

// Quiet section card for edit pages — replaces antd <Card title>.
// Consistent with Phase-1 card standards: brand-primary title with bottom border, no heavy shadow.
export const CardSection = (props: CardSectionProps) => {
  const { title, description, children } = props;

  return (
    <section className="rounded-lg border border-[color:var(--color-line)] bg-[color:var(--color-white)]">
      <div className="border-b border-[color:var(--color-line)] px-6 py-4">
        <h2 className="m-0 text-sm font-semibold text-[color:var(--color-primary)]">{title}</h2>
        {description ? <p className="mt-0.5 m-0 text-xs text-[color:var(--color-muted)]">{description}</p> : null}
      </div>
      <div className="flex flex-col gap-5 px-6 py-5">{children}</div>
    </section>
  );
};
