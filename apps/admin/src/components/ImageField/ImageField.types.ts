import type { AutosaveFieldBaseProps } from "../fields/fields.types";

export enum ImageAspectRatio {
  Wide = "16 / 9",
  Square = "1 / 1",
  Portrait = "4 / 5",
  // Uniform option posters.
  Poster = "3 / 5",
}

// "compact" shows the photo as a small thumbnail beside its actions (item drawers); "wide" fills the field's width.
export enum ImageInputVariant {
  Wide = "wide",
  Compact = "compact",
  // A school logo: laid out like compact, but shown whole.
  Logo = "logo",
}

export interface ImageFieldProps extends AutosaveFieldBaseProps {
  // The media id the screen currently shows from the overlay.
  effectiveValue: string | null;
  aspectRatio: ImageAspectRatio;
  variant?: ImageInputVariant;
  allowDecorative?: boolean;
}

export interface UseImageFieldOptions {
  tableName: string;
  rowId: string;
  field: string;
  effectiveValue: string | null;
}
