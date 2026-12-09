import { Button, Tooltip } from "antd";
import { FileText, Image, Link, Pin } from "lucide-react";

import {
  COMPOSER_ADD_BAR_BUTTON_SIZE,
  COMPOSER_ADD_BAR_COPY,
  COMPOSER_ADD_BAR_ICON_SIZE,
} from "./ComposerAddBar.constants";
import { useComposerAddBar } from "./ComposerAddBar.hooks";
import type { ComposerAddBarProps } from "./ComposerAddBar.types";

// Quick adders: photo, link, document and pin, each an icon button with a tooltip.
export const ComposerAddBar = (props: ComposerAddBarProps) => {
  const { announcement, isLinkOpen, isDocumentOpen, onToggleLink, onToggleDocument } = props;
  const { isPinned, onPinHandler, onPhotoHandler } = useComposerAddBar({
    announcementId: announcement.id,
    isPinned: announcement.isPinned,
  });
  const buttonStyle = { width: COMPOSER_ADD_BAR_BUTTON_SIZE, height: COMPOSER_ADD_BAR_BUTTON_SIZE };

  return (
    <div className="flex items-center justify-between gap-3 rounded-lg border border-[color:var(--color-line)] px-3 py-1">
      <span className="text-sm font-medium text-[color:var(--color-ink)]">{COMPOSER_ADD_BAR_COPY.label}</span>
      <div className="flex items-center">
        <Tooltip title={COMPOSER_ADD_BAR_COPY.photo}>
          <Button
            type="text"
            style={buttonStyle}
            aria-label={COMPOSER_ADD_BAR_COPY.photo}
            icon={<Image size={COMPOSER_ADD_BAR_ICON_SIZE} />}
            onClick={onPhotoHandler}
          />
        </Tooltip>
        <Tooltip title={COMPOSER_ADD_BAR_COPY.link}>
          <Button
            type={isLinkOpen ? "default" : "text"}
            style={buttonStyle}
            aria-label={COMPOSER_ADD_BAR_COPY.link}
            aria-pressed={isLinkOpen}
            icon={<Link size={COMPOSER_ADD_BAR_ICON_SIZE} />}
            onClick={onToggleLink}
          />
        </Tooltip>
        <Tooltip title={COMPOSER_ADD_BAR_COPY.document}>
          <Button
            type={isDocumentOpen ? "default" : "text"}
            style={buttonStyle}
            aria-label={COMPOSER_ADD_BAR_COPY.document}
            aria-pressed={isDocumentOpen}
            icon={<FileText size={COMPOSER_ADD_BAR_ICON_SIZE} />}
            onClick={onToggleDocument}
          />
        </Tooltip>
        <Tooltip title={isPinned ? COMPOSER_ADD_BAR_COPY.unpin : COMPOSER_ADD_BAR_COPY.pin}>
          <Button
            type={isPinned ? "default" : "text"}
            style={buttonStyle}
            aria-label={isPinned ? COMPOSER_ADD_BAR_COPY.unpin : COMPOSER_ADD_BAR_COPY.pin}
            aria-pressed={isPinned}
            icon={<Pin size={COMPOSER_ADD_BAR_ICON_SIZE} />}
            onClick={onPinHandler}
          />
        </Tooltip>
      </div>
    </div>
  );
};
