import { FormControlLabel } from "@kalortech/shared-components";
import { EditorContent, useEditorState } from "@tiptap/react";

import { AutosaveMode, emptyToNull, useAutosaveField, useIsReadOnly } from "~hooks";

import { useRichRulesEditor } from "./RichRulesField.hooks";
import styles from "./RichRulesField.module.scss";
import { RulesPreview } from "./RulesPreview";
import { RulesToolbar } from "./RulesToolbar";
import type { RichRulesEditorState, RichRulesFieldProps } from "./RichRulesField.types";

// Rules as formatted text (bold, italic, links, lists) instead of Markdown source. It still saves Markdown, so the
// website and Review changes see the same kind of value as before.
export const RichRulesField = (props: RichRulesFieldProps) => {
  const { label, tableName, rowId, field, effectiveValue, isReadOnly, isRequired, placeholder } = props;
  const isContextReadOnly = useIsReadOnly();
  const isDisabled = Boolean(isReadOnly) || isContextReadOnly;
  const { value, error, onChange, onBlur } = useAutosaveField<string | null>({
    tableName,
    rowId,
    field,
    effectiveValue,
    mode: AutosaveMode.Blur,
    normalize: emptyToNull,
  });
  const editor = useRichRulesEditor({ value, effectiveValue, isReadOnly: isDisabled, placeholder, onChange, onBlur });
  const editorState = useEditorState<RichRulesEditorState>({
    editor,
    selector: ({ editor: current }) => ({
      isBold: current.isActive("bold"),
      isItalic: current.isActive("italic"),
      isBulletList: current.isActive("bulletList"),
      isOrderedList: current.isActive("orderedList"),
      isLink: current.isActive("link"),
      isSelectionEmpty: current.state.selection.empty,
    }),
  });

  return (
    <FormControlLabel label={label} name={field} required={isRequired} layout="vertical">
      <div className="flex min-w-0 flex-col gap-2">
        <div className={styles.root}>
          <RulesToolbar editor={editor} editorState={editorState} isDisabled={isDisabled} />
          <EditorContent editor={editor} className={styles.content} />
        </div>
        {error && (
          <p role="alert" className="m-0 text-xs text-[color:var(--color-danger)]">
            {error}
          </p>
        )}
        <RulesPreview markdown={value} />
      </div>
    </FormControlLabel>
  );
};
