import cn from "classnames";
import { Link } from "react-router-dom";

import { UniformsStripTone } from "./UniformsStripItem.types";
import type { UniformsStripItemProps } from "./UniformsStripItem.types";

// One fact on the strip: a title, its status and the link to where it is edited.
export const UniformsStripItem = (props: UniformsStripItemProps) => {
  const { title, status, linkText, linkLabel, linkPath, tone } = props;

  return (
    <div className="flex min-w-0 items-center gap-2 text-sm">
      {tone !== undefined && (
        <span
          aria-hidden="true"
          className={cn(
            "h-2 w-2 shrink-0 rounded-full",
            tone === UniformsStripTone.Set ? "bg-[color:var(--color-primary)]" : "bg-[color:var(--color-warning)]",
          )}
        />
      )}
      <span className="shrink-0 font-semibold text-[color:var(--color-primary)]">{title}</span>
      <span className="truncate text-[color:var(--color-ink-2)]" title={status}>
        {status}
      </span>
      <Link
        to={linkPath}
        aria-label={linkLabel}
        className="shrink-0 font-medium text-[color:var(--color-primary)] underline underline-offset-4"
      >
        {linkText}
      </Link>
    </div>
  );
};
