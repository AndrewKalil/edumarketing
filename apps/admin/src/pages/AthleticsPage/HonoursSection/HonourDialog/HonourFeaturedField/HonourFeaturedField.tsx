import { DisabledReason, SwitchField } from "~components";
import { HONOURS_TABLE, HonourField } from "~services";

import { FEATURED_FIELD_COPY } from "../HonourDialog.constants";
import type { HonourFeaturedFieldProps } from "./HonourFeaturedField.types";

// Mirrors the three-highlight cap for UX; the database enforces it.
export const HonourFeaturedField = (props: HonourFeaturedFieldProps) => {
  const { honour, featuredCount, featuredMax, isBlocked } = props;

  return (
    <div className="flex flex-col gap-1">
      <DisabledReason reason={isBlocked ? FEATURED_FIELD_COPY.limitReached(featuredMax) : undefined}>
        <SwitchField
          label={FEATURED_FIELD_COPY.label}
          tableName={HONOURS_TABLE}
          rowId={honour.id}
          field={HonourField.IsFeatured}
          effectiveValue={honour.isFeatured}
          isReadOnly={isBlocked}
        />
      </DisabledReason>
      {!isBlocked && (
        <span className="text-sm text-[color:var(--color-muted)]">
          {FEATURED_FIELD_COPY.usage(featuredCount, featuredMax)}
        </span>
      )}
    </div>
  );
};
