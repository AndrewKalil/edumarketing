import { useLayoutEffect, useRef } from "react";

import { applyCssVariables } from "~utils";

import { BRAND_PREVIEW_COPY } from "./BrandPreview.constants";
import type { BrandPreviewProps } from "./BrandPreview.types";

// A small mock page painted with the unpublished tokens; the variables stay inside this box.
export const BrandPreview = (props: BrandPreviewProps) => {
  const { tokens } = props;
  const previewRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!previewRef.current) return undefined;
    return applyCssVariables(previewRef.current, tokens);
  }, [tokens]);

  return (
    <div
      ref={previewRef}
      role="img"
      aria-label={BRAND_PREVIEW_COPY.label}
      className="overflow-hidden rounded-lg border border-[color:var(--color-line)] bg-[color:var(--color-white)]"
    >
      <div className="border-0 border-b-4 border-solid border-[color:var(--color-accent)] bg-[color:var(--color-primary)] px-4 py-3 text-sm font-semibold text-[color:var(--color-on-primary)]">
        {BRAND_PREVIEW_COPY.header}
      </div>
      <div className="flex flex-col gap-2 p-4">
        <span className="text-lg font-semibold text-[color:var(--color-primary)]">{BRAND_PREVIEW_COPY.heading}</span>
        <span className="text-sm text-[color:var(--color-ink)]">{BRAND_PREVIEW_COPY.body}</span>
        <span className="text-sm text-[color:var(--color-muted)]">{BRAND_PREVIEW_COPY.muted}</span>
        <span className="rounded bg-[color:var(--color-tint-1)] px-3 py-2 text-sm text-[color:var(--color-primary)]">
          {BRAND_PREVIEW_COPY.highlight}
        </span>
        <span className="self-start rounded bg-[color:var(--color-primary)] px-3 py-1.5 text-sm text-[color:var(--color-on-primary)]">
          {BRAND_PREVIEW_COPY.button}
        </span>
      </div>
    </div>
  );
};
