import { Button } from "antd";

import { ImageAltTextField, ImageAspectRatio, ImageTileInput } from "~components";

import { DIVISION_DIALOG_COPY } from "../../DivisionsSection.constants";
import { useDivisionPreview } from "./DivisionPreview.hooks";
import type { DivisionPreviewProps } from "./DivisionPreview.types";

// The division's photo for the Academics page. The photo is the control; nothing stands in when it is empty.
export const DivisionPreview = (props: DivisionPreviewProps) => {
  const { view, isReadOnly } = props;
  const { division } = view;
  const { mediaId, onChange, onRemovePhotoHandler } = useDivisionPreview(props);

  return (
    <figure
      aria-label={DIVISION_DIALOG_COPY.previewLabel}
      className="m-0 mx-auto flex w-full max-w-[14rem] flex-col gap-3 rounded-lg border border-solid border-[color:var(--color-line)] bg-[color:var(--color-white)] p-3 md:max-w-none"
    >
      <figcaption className="text-sm font-semibold text-[color:var(--color-primary)]">{DIVISION_DIALOG_COPY.previewTitle}</figcaption>
      <ImageTileInput
        id={`${division.id}-photo`}
        value={mediaId}
        aspectRatio={ImageAspectRatio.Wide}
        fallback={null}
        isReadOnly={isReadOnly}
        onChange={onChange}
      />
      {mediaId === null ? (
        <p className="m-0 text-xs text-[color:var(--color-muted)]">{DIVISION_DIALOG_COPY.noPhotoHint}</p>
      ) : (
        <div className="flex flex-col gap-2">
          <ImageAltTextField mediaId={mediaId} />
          <Button type="link" size="small" className="self-start px-0" disabled={isReadOnly} onClick={onRemovePhotoHandler}>
            {DIVISION_DIALOG_COPY.removePhoto}
          </Button>
        </div>
      )}
    </figure>
  );
};
