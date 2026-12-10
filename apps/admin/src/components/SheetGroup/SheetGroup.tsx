import { Button } from "antd";
import { Plus } from "lucide-react";

import { SHEET_GROUP_ICON_SIZE } from "./SheetGroup.constants";
import type { SheetGroupProps } from "./SheetGroup.types";

// One group inside a white sheet: a quiet header (title, subtitle, icon tools and a text button on the right) and its
// rows below.
export const SheetGroup = (props: SheetGroupProps) => {
  const { title, titleIcon, subtitle, tools, actionLabel, actionAriaLabel, isActionDisabled = false, onAction, children } = props;

  return (
    <section className="flex flex-col gap-2">
      <header className="flex flex-wrap items-center gap-x-3 gap-y-1">
        {titleIcon}
        <div className="flex min-w-0 flex-1 flex-col">
          <h3 className="m-0 truncate text-base font-semibold text-[color:var(--color-ink)]">{title}</h3>
          {subtitle && <span className="truncate text-[13px] text-[color:var(--color-muted)]">{subtitle}</span>}
        </div>
        {tools}
        {actionLabel && (
          <Button
            type="text"
            
            aria-label={actionAriaLabel}
            disabled={isActionDisabled}
            icon={<Plus size={SHEET_GROUP_ICON_SIZE} aria-hidden="true" />}
            className="!text-[color:var(--color-primary)]"
            onClick={onAction}
          >
            {actionLabel}
          </Button>
        )}
      </header>
      {children}
    </section>
  );
};
