import cn from "classnames";

import type { CardSectionProps } from "./CardSection.types";

// Section card for edit pages — replaces antd <Card title>.
// "sheet" variant: white surface with 16px corners, no border, quiet heading. "card" is the older bordered look,
// kept until every page has moved to the sheet.
export const CardSection = (props: CardSectionProps) => {
  const { title, description, action, footer, variant = "card", children } = props;
  const isSheet = variant === "sheet";

  return (
    <section
      className={cn(
        "bg-[color:var(--color-white)]",
        isSheet ? "rounded-[var(--radius-sheet)]" : "rounded-lg border border-[color:var(--color-line)]",
      )}
    >
      <div
        className={cn(
          "flex items-center justify-between gap-3 px-6 py-4",
          !isSheet && "border-b border-[color:var(--color-line)]",
        )}
      >
        <div className="min-w-0">
          <h2
            className={cn(
              "m-0",
              isSheet
                ? "text-base font-semibold text-[color:var(--color-ink)]"
                : "text-sm font-semibold text-[color:var(--color-primary)]",
            )}
          >
            {title}
          </h2>
          {description ? <p className="mt-0.5 m-0 text-xs text-[color:var(--color-muted)]">{description}</p> : null}
        </div>
        {action ? <div className="shrink-0">{action}</div> : null}
      </div>
      <div className={cn("flex flex-col gap-5 px-6 pb-5", !isSheet && "pt-5")}>{children}</div>
      {footer ? (
        <div
          className={cn(
            "px-6 py-3 text-sm text-[color:var(--color-muted)]",
            isSheet ? "border-t border-[color:var(--color-row-line)]" : "border-t border-[color:var(--color-line)]",
          )}
        >
          {footer}
        </div>
      ) : null}
    </section>
  );
};
