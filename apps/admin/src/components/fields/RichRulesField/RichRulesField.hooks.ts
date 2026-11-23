import { useCallback, useEffect, useRef } from "react";
import { Markdown } from "@tiptap/markdown";
import { useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";

import { RICH_RULES_LINK_PROTOCOL } from "./RichRulesField.constants";
import { isSameMarkdown } from "./RichRulesField.utils";
import type { UseRichRulesEditorOptions } from "./RichRulesField.types";

// Builds the editor and keeps it in step with the autosaved Markdown value. It only reports a change when the person
// edits: loading, restoring a draft and a no-op edit never produce a write.
export const useRichRulesEditor = (options: UseRichRulesEditorOptions) => {
  const { value, effectiveValue, isReadOnly, placeholder, onChange, onBlur } = options;
  const lastMarkdownRef = useRef<string | null>(value);
  const effectiveValueRef = useRef<string | null>(effectiveValue);
  effectiveValueRef.current = effectiveValue;

  const onUpdateHandler = useCallback(
    (markdown: string) => {
      lastMarkdownRef.current = markdown;
      // Text that reads the same as what is saved is reported as the saved text itself, so no change is recorded.
      const unchanged = isSameMarkdown(markdown, effectiveValueRef.current);
      onChange({ target: { value: unchanged ? effectiveValueRef.current : markdown } });
    },
    [onChange],
  );

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        blockquote: false,
        code: false,
        codeBlock: false,
        hardBreak: false,
        heading: false,
        horizontalRule: false,
        strike: false,
        underline: false,
        link: {
          openOnClick: false,
          autolink: false,
          linkOnPaste: false,
          protocols: [],
          isAllowedUri: (url) => url.toLowerCase().startsWith(`${RICH_RULES_LINK_PROTOCOL}://`),
        },
      }),
      Markdown,
    ],
    content: value ?? "",
    contentType: "markdown",
    editable: !isReadOnly,
    editorProps: {
      attributes: {
        role: "textbox",
        "aria-multiline": "true",
        ...(placeholder ? { "aria-placeholder": placeholder } : {}),
      },
    },
    onUpdate: ({ editor: updatedEditor }) => onUpdateHandler(updatedEditor.getMarkdown()),
    onBlur,
  });

  useEffect(() => {
    editor.setEditable(!isReadOnly);
  }, [editor, isReadOnly]);

  // A value that changed from outside (a draft restored in Review changes) replaces the text.
  useEffect(() => {
    if (isSameMarkdown(value, lastMarkdownRef.current)) return;
    lastMarkdownRef.current = value;
    editor.commands.setContent(value ?? "", { contentType: "markdown", emitUpdate: false });
  }, [editor, value]);

  return editor;
};
