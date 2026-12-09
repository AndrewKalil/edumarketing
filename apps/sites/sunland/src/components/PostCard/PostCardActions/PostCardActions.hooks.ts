import { useCallback, useEffect, useRef, useState } from "react";
import { generatePath } from "react-router-dom";

import { AppRoute } from "~constants";

import { LINK_COPIED_MS } from "./PostCardActions.constants";
import type { PostCardActionsProps } from "./PostCardActions.types";

// Copy link and Share for one post. Share falls back to copying where the browser cannot share.
export const usePostCardActions = (props: PostCardActionsProps) => {
  const { slug, title } = props;
  const [isCopied, setIsCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const getUrl = useCallback(
    () => new URL(generatePath(AppRoute.AnnouncementDetail, { slug }), window.location.origin).toString(),
    [slug],
  );

  const onCopyHandler = useCallback(async () => {
    await navigator.clipboard.writeText(getUrl());
    setIsCopied(true);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setIsCopied(false), LINK_COPIED_MS);
  }, [getUrl]);

  const onShareHandler = useCallback(async () => {
    if (typeof navigator.share !== "function") {
      await onCopyHandler();
      return;
    }
    try {
      await navigator.share({ url: getUrl(), title: title ?? undefined });
    } catch {
      // The visitor closed the share sheet; nothing to do.
    }
  }, [getUrl, onCopyHandler, title]);

  return { isCopied, onCopyHandler, onShareHandler };
};
