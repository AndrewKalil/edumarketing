import cn from "classnames";

import type { CardSectionProps } from "./CardSection.types";

// Section on the white sheet for edit pages: 16px corners, no border, quiet heading (ticket 88).
export const CardSection = (props: CardSectionProps) => {
  const { title, description, action, footer, isFlush = false, children } = props;
  const paddingX = isFlush ? "px-0" : "px-4 md:px-6";

  return (
    <section className={cn("bg-[color:var(--color-white)]", !isFlush && "rounded-[var(--radius-sheet)]")}>
      <div className={cn("flex items-center justify-between gap-3 py-4", paddingX)}>
        <div className="min-w-0">
          <h2 className="m-0 text-base font-semibold text-[color:var(--color-ink)]">{title}</h2>
          {description ? <p className="mt-0.5 m-0 text-xs text-[color:var(--color-muted)]">{description}</p> : null}
        </div>
        {action ? <div className="shrink-0">{action}</div> : null}
      </div>
      <div className={cn("flex flex-col gap-5 pb-5", paddingX)}>{children}</div>
      {footer ? (
        <div className={cn("border-t border-[color:var(--color-row-line)] py-3 text-sm text-[color:var(--color-muted)]", paddingX)}>
          {footer}
        </div>
      ) : null}
    </section>
  );
};
