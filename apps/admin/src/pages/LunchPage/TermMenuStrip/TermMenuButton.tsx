import { useCallback } from "react";
import { FileText } from "lucide-react";

import { formatBytes } from "~utils";

import { TERM_MENU_COPY } from "./TermMenuStrip.constants";
import type { TermMenuButtonProps } from "./TermMenuStrip.types";

const ICON_SIZE = 14;

// One term menu: click to open it in the edit modal.
export const TermMenuButton = (props: TermMenuButtonProps) => {
  const { entry, onOpen } = props;
  const { document, sizeBytes } = entry;
  const { id, name } = document;

  const onOpenHandler = useCallback(() => onOpen(id), [onOpen, id]);

  return (
    <button
      type="button"
      className="flex cursor-pointer items-center gap-2 rounded-lg border border-[color:var(--color-line)] bg-[color:var(--color-white)] px-3 py-1.5 text-sm transition-colors duration-100 hover:bg-[color:var(--color-tint-hover)] motion-reduce:transition-none"
      onClick={onOpenHandler}
    >
      <FileText size={ICON_SIZE} aria-hidden="true" className="text-[color:var(--color-muted)]" />
      <span className="font-medium">{name || TERM_MENU_COPY.untitled}</span>
      <span className="text-[color:var(--color-muted)]">{sizeBytes === null ? TERM_MENU_COPY.uploading : formatBytes(sizeBytes)}</span>
    </button>
  );
};
