import { useCallback, useState } from "react";
import type { FocusEvent } from "react";

export const useCopyLink = (link: string) => {
  const [isCopied, setIsCopied] = useState(false);

  // Without clipboard access the link stays in the field beside the button, ready to copy by hand.
  const onCopyHandler = useCallback(() => {
    void navigator.clipboard
      ?.writeText(link)
      .then(() => setIsCopied(true))
      .catch(() => setIsCopied(false));
  }, [link]);
  const onSelectHandler = useCallback((event: FocusEvent<HTMLInputElement>) => event.target.select(), []);

  return { isCopied, onCopyHandler, onSelectHandler };
};
