import type { ComponentType } from "react";

import { BooleanValue } from "./BooleanValue";
import { ValueKind } from "./ChangeValue.types";
import { DateTimeValue } from "./DateTimeValue";
import { DateValue } from "./DateValue";
import { EmptyValue } from "./EmptyValue";
import { MediaValue } from "./MediaValue";
import { ReferenceValue } from "./ReferenceValue";
import { TextValue } from "./TextValue";
import type { ChangeValueProps } from "./ChangeValue.types";

// Adding a kind (media thumbnail, "moved to position N") is one enum key, one entry here, one rule in getValueKind.
export const VALUE_COMPONENTS: Record<ValueKind, ComponentType<ChangeValueProps>> = {
  [ValueKind.Empty]: EmptyValue,
  [ValueKind.Text]: TextValue,
  [ValueKind.Boolean]: BooleanValue,
  [ValueKind.Date]: DateValue,
  [ValueKind.DateTime]: DateTimeValue,
  [ValueKind.Media]: MediaValue,
  [ValueKind.Reference]: ReferenceValue,
};

// Columns that hold a media id (shown as a thumbnail or file name).
export const MEDIA_VALUE_FIELDS = ["image_media_id", "file_media_id", "crest_media_id", "hero_media_id", "share_image_media_id"];

// Columns that point at another content row, and the table that row lives in.
export const REFERENCE_VALUE_TABLES: Record<string, string> = {
  document_id: "documents",
  school_year_id: "school_years",
};
