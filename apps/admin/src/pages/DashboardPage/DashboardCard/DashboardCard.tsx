import type { DashboardCardProps } from "./DashboardCard.types";

export const DashboardCard = (props: DashboardCardProps) => {
  const { title, children, className } = props;

  return (
    <section
      className={`flex flex-col gap-3 rounded-lg border border-[color:var(--color-line)] bg-[color:var(--color-white)] p-4 ${className ?? ""}`}
    >
      <h2 className="m-0 text-base font-semibold text-[color:var(--color-ink)]">{title}</h2>
      {children}
    </section>
  );
};
