import type { PageHeaderProps } from "./PageHeader.types";

export const PageHeader = (props: PageHeaderProps) => {
  const { title, count, badge, description, actions } = props;

  return (
    <header className="flex flex-wrap items-end justify-between gap-3 border-b border-[color:var(--color-line)] pb-5">
      <div className="flex min-w-0 flex-col gap-1.5">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="m-0 text-2xl font-semibold text-[color:var(--color-ink)]">{title}</h1>
          {count === undefined ? null : (
            <span className="text-sm text-[color:var(--color-muted)]">{count}</span>
          )}
          {badge}
        </div>
        {description ? <p className="m-0 text-sm text-[color:var(--color-muted)]">{description}</p> : null}
      </div>
      {actions ? <div className="flex shrink-0 items-center gap-2">{actions}</div> : null}
    </header>
  );
};
