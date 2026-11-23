import { useCallback, useState } from "react";
import type { ChangeEvent } from "react";

import { RICH_RULES_COPY, RICH_RULES_LINK_PATTERN } from "../RichRulesField.constants";
import type { RulesLinkButtonProps } from "./RulesLinkButton.types";

export const useRulesLinkButton = (props: Pick<RulesLinkButtonProps, "editor">) => {
  const { editor } = props;
  const [isOpen, setIsOpen] = useState(false);
  const [address, setAddress] = useState("");
  const [error, setError] = useState<string | undefined>(undefined);

  // Opening starts from the link under the cursor, if there is one.
  const onOpenChangeHandler = useCallback(
    (nextIsOpen: boolean) => {
      setIsOpen(nextIsOpen);
      setError(undefined);
      if (nextIsOpen) setAddress(String(editor.getAttributes("link").href ?? ""));
    },
    [editor],
  );
  const onAddressChangeHandler = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    setAddress(event.target.value);
    setError(undefined);
  }, []);

  const onApplyHandler = useCallback(() => {
    const href = address.trim();
    if (!RICH_RULES_LINK_PATTERN.test(href)) {
      setError(RICH_RULES_COPY.linkInvalid);
      return;
    }
    editor.chain().focus().extendMarkRange("link").setLink({ href }).run();
    setIsOpen(false);
  }, [editor, address]);

  const onRemoveHandler = useCallback(() => {
    editor.chain().focus().extendMarkRange("link").unsetLink().run();
    setIsOpen(false);
  }, [editor]);

  return { isOpen, address, error, onOpenChangeHandler, onAddressChangeHandler, onApplyHandler, onRemoveHandler };
};
