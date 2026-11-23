import type { Editor } from "@tiptap/react";

import type { RichRulesEditorState } from "../RichRulesField.types";

export interface RulesToolbarProps {
  editor: Editor;
  editorState: RichRulesEditorState;
  isDisabled: boolean;
}
