import { GraduationCap } from "lucide-react";

import { ImageAltTextField, ImageAspectRatio, ImageTileInput } from "~components";

import { GRADE_DIALOG_COPY, GRADE_ICON_SIZE, GRADES_COPY } from "../../GradesSection.constants";
import { useGradePreview } from "./GradePreview.hooks";
import type { GradePreviewProps } from "./GradePreview.types";

// A live render of the grade on the Academics page. The photo is the control.
export const GradePreview = (props: GradePreviewProps) => {
  const { grade, isReadOnly } = props;
  const { mediaId, onChange } = useGradePreview(props);

  return (
    <figure
      aria-label={GRADE_DIALOG_COPY.previewLabel}
      className="m-0 flex w-full flex-col gap-3 rounded-lg border border-solid border-[color:var(--color-line)] bg-[color:var(--color-white)] p-3"
    >
      <figcaption className="text-sm font-semibold text-[color:var(--color-primary)]">{GRADE_DIALOG_COPY.previewTitle}</figcaption>
      <ImageTileInput
        id={`${grade.id}-photo`}
        value={mediaId}
        aspectRatio={ImageAspectRatio.Wide}
        isReadOnly={isReadOnly}
        fallback={
          <span className="flex h-full w-full items-center justify-center bg-[color:var(--color-tint-1)] text-[color:var(--color-primary)]">
            <GraduationCap size={GRADE_ICON_SIZE} aria-hidden="true" />
          </span>
        }
        onChange={onChange}
      />
      <div className="flex min-w-0 flex-col gap-1">
        <span className="break-words text-base font-semibold text-[color:var(--color-ink)]">{grade.title}</span>
        <span className="line-clamp-4 break-words text-sm text-[color:var(--color-muted)]">
          {grade.description || GRADES_COPY.noDescription}
        </span>
      </div>
      {mediaId !== null && <ImageAltTextField mediaId={mediaId} />}
    </figure>
  );
};
