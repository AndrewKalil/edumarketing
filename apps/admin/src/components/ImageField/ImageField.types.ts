import type { AutosaveFieldBaseProps } from "../fields/fields.types";

export enum ImageAspectRatio {
  Wide = "16 / 9",
  Square = "1 / 1",
  Portrait = "4 / 5",
}

export interface ImageFieldProps extends AutosaveFieldBaseProps {
  // The media id the screen currently shows from the overlay.
  effectiveValue: string | null;
  aspectRatio: ImageAspectRatio;
  allowDecorative?: boolean;
}

export interface UseImageFieldOptions {
  tableName: string;
  rowId: string;
  field: string;
  effectiveValue: string | null;
}
