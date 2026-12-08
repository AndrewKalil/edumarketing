import { Button } from "antd";

import { ImageAltTextField, ImageAspectRatio, ImageTileInput } from "~components";

import { DivisionAvatar, DivisionAvatarSize } from "../../DivisionAvatar";
import { DIVISION_DIALOG_COPY } from "../../DivisionsSection.constants";
import { useDivisionPreview } from "./DivisionPreview.hooks";
import type { DivisionPreviewProps } from "./DivisionPreview.types";

// A live render of the About page entry. The photo is the control: choosing one overrides the leader's photo.
export const DivisionPreview = (props: DivisionPreviewProps) => {
  const { view, isReadOnly } = props;
  const { division, leader } = view;
  const { mediaId, onChange, onUseLeaderPhotoHandler } = useDivisionPreview(props);

  return (
    <figure
      aria-label={DIVISION_DIALOG_COPY.previewLabel}
      className="m-0 mx-auto flex w-full max-w-[14rem] flex-col gap-3 rounded-lg border border-solid border-[color:var(--color-line)] bg-[color:var(--color-white)] p-3 md:max-w-none"
    >
      <figcaption className="text-sm font-semibold text-[color:var(--color-primary)]">{DIVISION_DIALOG_COPY.previewTitle}</figcaption>
      <ImageTileInput
        id={`${division.id}-photo`}
        value={mediaId}
        aspectRatio={ImageAspectRatio.Square}
        isReadOnly={isReadOnly}
        fallback={<DivisionAvatar name={leader?.name ?? null} imageMediaId={leader?.imageMediaId ?? null} size={DivisionAvatarSize.Preview} />}
        onChange={onChange}
      />
      <div className="flex flex-col">
        <span className="text-base font-semibold text-[color:var(--color-ink)]">{leader?.name ?? DIVISION_DIALOG_COPY.previewEmptyName}</span>
        {division.leaderTitle && <span className="text-sm text-[color:var(--color-muted)]">{division.leaderTitle}</span>}
        <span className="text-sm text-[color:var(--color-muted)]">{division.name}</span>
      </div>
      {mediaId === null ? (
        <p className="m-0 text-xs text-[color:var(--color-muted)]">{DIVISION_DIALOG_COPY.usesLeaderPhoto}</p>
      ) : (
        <div className="flex flex-col gap-2">
          <ImageAltTextField mediaId={mediaId} />
          <Button type="link" size="small" className="self-start px-0" disabled={isReadOnly} onClick={onUseLeaderPhotoHandler}>
            {DIVISION_DIALOG_COPY.useLeaderPhoto}
          </Button>
        </div>
      )}
    </figure>
  );
};
