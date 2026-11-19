import type { DashboardCardProps } from "./DashboardCard.types";

export const DashboardCard = (props: DashboardCardProps) => {
  const { title, children, className } = props;

  return (
    <section
      className={`flex flex-col gap-4 rounded-lg border border-[color:var(--color-line)] bg-[color:var(--color-white)] p-5 ${className ?? ""}`}
    >
      <h2 className="m-0 border-b border-[color:var(--color-line)] pb-3 text-sm font-semibold text-[color:var(--color-primary)]">
        {title}
      </h2>
      {children}
    </section>
  );
};
