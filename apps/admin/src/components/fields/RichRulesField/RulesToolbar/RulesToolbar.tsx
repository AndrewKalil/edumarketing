import { useCallback } from "react";
import { Button, Tooltip } from "antd";
import { Bold, Italic, List, ListOrdered } from "lucide-react";
import type { MouseEvent } from "react";

import { RICH_RULES_COPY, RICH_RULES_ICON_SIZE } from "../RichRulesField.constants";
import { RulesLinkButton } from "../RulesLinkButton";
import type { RulesToolbarProps } from "./RulesToolbar.types";

// Bold, italic, link and the two list kinds. The buttons keep the text selection, so a click formats what is selected.
export const RulesToolbar = (props: RulesToolbarProps) => {
  const { editor, editorState, isDisabled } = props;
  const { isBold, isItalic, isBulletList, isOrderedList, isLink, isSelectionEmpty } = editorState;

  const onMouseDownHandler = useCallback((event: MouseEvent) => event.preventDefault(), []);
  const onBoldHandler = useCallback(() => editor.chain().focus().toggleBold().run(), [editor]);
  const onItalicHandler = useCallback(() => editor.chain().focus().toggleItalic().run(), [editor]);
  const onBulletListHandler = useCallback(() => editor.chain().focus().toggleBulletList().run(), [editor]);
  const onOrderedListHandler = useCallback(() => editor.chain().focus().toggleOrderedList().run(), [editor]);

  return (
    <div
      role="toolbar"
      aria-label={RICH_RULES_COPY.toolbarLabel}
      className="flex items-center gap-1 border-0 border-b border-solid border-[color:var(--color-line)] px-2 py-1"
    >
      <Tooltip title={RICH_RULES_COPY.bold}>
        <Button
          type={isBold ? "primary" : "text"}
          size="small"
          aria-label={RICH_RULES_COPY.bold}
          aria-pressed={isBold}
          disabled={isDisabled}
          icon={<Bold size={RICH_RULES_ICON_SIZE} aria-hidden="true" />}
          onMouseDown={onMouseDownHandler}
          onClick={onBoldHandler}
        />
      </Tooltip>
      <Tooltip title={RICH_RULES_COPY.italic}>
        <Button
          type={isItalic ? "primary" : "text"}
          size="small"
          aria-label={RICH_RULES_COPY.italic}
          aria-pressed={isItalic}
          disabled={isDisabled}
          icon={<Italic size={RICH_RULES_ICON_SIZE} aria-hidden="true" />}
          onMouseDown={onMouseDownHandler}
          onClick={onItalicHandler}
        />
      </Tooltip>
      <RulesLinkButton
        editor={editor}
        isActive={isLink}
        isDisabled={isDisabled || (isSelectionEmpty && !isLink)}
      />
      <Tooltip title={RICH_RULES_COPY.bulletList}>
        <Button
          type={isBulletList ? "primary" : "text"}
          size="small"
          aria-label={RICH_RULES_COPY.bulletList}
          aria-pressed={isBulletList}
          disabled={isDisabled}
          icon={<List size={RICH_RULES_ICON_SIZE} aria-hidden="true" />}
          onMouseDown={onMouseDownHandler}
          onClick={onBulletListHandler}
        />
      </Tooltip>
      <Tooltip title={RICH_RULES_COPY.orderedList}>
        <Button
          type={isOrderedList ? "primary" : "text"}
          size="small"
          aria-label={RICH_RULES_COPY.orderedList}
          aria-pressed={isOrderedList}
          disabled={isDisabled}
          icon={<ListOrdered size={RICH_RULES_ICON_SIZE} aria-hidden="true" />}
          onMouseDown={onMouseDownHandler}
          onClick={onOrderedListHandler}
        />
      </Tooltip>
    </div>
  );
};
