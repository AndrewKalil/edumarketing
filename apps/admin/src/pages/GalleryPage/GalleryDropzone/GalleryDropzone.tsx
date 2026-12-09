import { Button } from "antd";
import { ImagePlus } from "lucide-react";

import { GALLERY_ICON_SIZE, GALLERY_UPLOAD_COPY } from "../GalleryPage.constants";
import type { GalleryDropzoneProps } from "./GalleryDropzone.types";

// The drop target's text and "Choose photos" button. The page's sheet takes the drops and owns the file input.
export const GalleryDropzone = (props: GalleryDropzoneProps) => {
  const { onOpenPicker } = props;

  return (
    <div className="flex flex-col items-center gap-2 rounded-lg border border-dashed border-[color:var(--color-line)] px-4 py-5 text-center">
      <ImagePlus size={GALLERY_ICON_SIZE * 1.5} aria-hidden="true" className="text-[color:var(--color-muted)]" />
      <span className="text-sm font-semibold text-[color:var(--color-ink)]">{GALLERY_UPLOAD_COPY.title}</span>
      <span className="text-sm text-[color:var(--color-muted)]">{GALLERY_UPLOAD_COPY.hint}</span>
      <Button onClick={onOpenPicker}>{GALLERY_UPLOAD_COPY.button}</Button>
    </div>
  );
};
