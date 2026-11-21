import { PopConfirmButton } from "@kalortech/shared-components";
import cn from "classnames";
import { GripVertical, ImagePlus, Trash2 } from "lucide-react";

import { UNIFORM_GRID_ICON_SIZE, UNIFORM_OPTION_COPY, UNIFORM_SMALL_ICON_SIZE, UNIFORMS_PAGE_COPY } from "../UniformsPage.constants";
import { useUniformOptionTile } from "./UniformOptionTile.hooks";
import type { UniformOptionTileProps } from "./UniformOptionTile.types";

// One option: a 3:5 poster, its caption and its description. Clicking the poster opens the editor; the grip and the
// remove button appear on hover or keyboard focus.
export const UniformOptionTile = (props: UniformOptionTileProps) => {
  const { option } = props;
  const { caption, imageMediaId } = option;
  const {
    imageUrl,
    altText,
    isDecorative,
    style,
    setNodeRef,
    setActivatorNodeRef,
    dragAttributes,
    dragListeners,
    onSelectHandler,
    onDeleteHandler,
  } = useUniformOptionTile(props);
  const title = caption || UNIFORMS_PAGE_COPY.untitledOption;
  const description = isDecorative ? UNIFORM_OPTION_COPY.decorative : (altText ?? UNIFORM_OPTION_COPY.noDescription);

  return (
    <div ref={setNodeRef} style={style} className="group relative flex min-w-0 flex-col gap-2">
      <button
        type="button"
        aria-label={UNIFORM_OPTION_COPY.edit(title)}
        className={cn(
          "relative block aspect-[3/5] w-full cursor-pointer overflow-hidden rounded-md border border-solid bg-[color:var(--color-tint-2)] p-0",
          imageMediaId === null ? "border-[color:var(--color-warning-border)]" : "border-[color:var(--color-line)]",
        )}
        onClick={onSelectHandler}
      >
        {imageUrl ? (
          <img src={imageUrl} alt="" className="h-full w-full object-cover object-top" />
        ) : (
          <span className="flex h-full w-full flex-col items-center justify-center gap-1 text-xs text-[color:var(--color-warning)]">
            <ImagePlus size={UNIFORM_GRID_ICON_SIZE} aria-hidden="true" />
            {UNIFORM_OPTION_COPY.addPhoto}
          </span>
        )}
      </button>
      <button
        type="button"
        ref={setActivatorNodeRef}
        aria-label={UNIFORM_OPTION_COPY.reorderLabel(title)}
        className="absolute left-2 top-2 cursor-grab touch-none rounded-md border-0 bg-[color:var(--color-white)] p-1 text-[color:var(--color-muted)] opacity-0 shadow-sm transition-opacity focus-visible:opacity-100 group-hover:opacity-100"
        {...dragAttributes}
        {...dragListeners}
      >
        <GripVertical size={UNIFORM_SMALL_ICON_SIZE} aria-hidden="true" />
      </button>
      <div className="absolute right-2 top-2 rounded-md bg-[color:var(--color-white)] opacity-0 shadow-sm transition-opacity focus-within:opacity-100 group-hover:opacity-100">
        <PopConfirmButton
          Icon={Trash2}
          size={UNIFORM_SMALL_ICON_SIZE}
          type="text"
          danger
          tooltip={UNIFORM_OPTION_COPY.remove}
          title={UNIFORM_OPTION_COPY.removeConfirm}
          okText={UNIFORM_OPTION_COPY.removeOk}
          cancelText={UNIFORM_OPTION_COPY.cancel}
          showPopConfirm
          onConfirm={onDeleteHandler}
        />
      </div>
      <span className="truncate text-sm font-medium text-[color:var(--color-ink)]" title={title}>
        {title}
      </span>
      <span
        className={cn(
          "-mt-1 truncate text-xs",
          imageMediaId === null ? "font-medium text-[color:var(--color-warning)]" : "text-[color:var(--color-muted)]",
        )}
        title={description}
      >
        {imageMediaId === null ? UNIFORM_OPTION_COPY.addPhoto : description}
      </span>
    </div>
  );
};
