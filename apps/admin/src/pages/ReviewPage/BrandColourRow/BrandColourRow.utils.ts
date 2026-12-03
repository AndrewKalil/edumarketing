import type { DraftChange, JsonValue } from "@edumarketing/domain";

import { SHOWN_COLOUR_FIELDS } from "./BrandColourRow.constants";
import type { ColourDifference } from "./BrandColourRow.types";

const toColour = (value: JsonValue | null): string | null => (typeof value === "string" ? value : null);

// First old value to last new value, per colour.
export const getColourDifferences = (changes: DraftChange[]): ColourDifference[] =>
  SHOWN_COLOUR_FIELDS.flatMap((shown) => {
    const { field, label } = shown;
    const ofField = changes.filter((change) => change.field === `${field}`).sort((first, second) => first.seq - second.seq);
    if (ofField.length === 0) return [];
    return [{ field, label, from: toColour(ofField[0].oldValue), to: toColour(ofField[ofField.length - 1].newValue) }];
  });
