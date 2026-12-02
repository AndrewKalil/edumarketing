import { useCallback, useEffect, useRef, useState } from "react";

import { ImageLoadState } from "./SmartImage.types";

// A missing smaller copy falls back to the original; a missing original falls back to the caller's placeholder.
export const useImageFallback = (srcSet: string | undefined) => {
  const imageRef = useRef<HTMLImageElement>(null);
  const [failedState, setFailedState] = useState<ImageLoadState | null>(null);
  const loadState = failedState ?? (srcSet ? ImageLoadState.Responsive : ImageLoadState.Original);

  const onErrorHandler = useCallback(() => {
    setFailedState(loadState === ImageLoadState.Responsive ? ImageLoadState.Original : ImageLoadState.Failed);
  }, [loadState]);

  // A pre-rendered image can fail before React is listening.
  useEffect(() => {
    const image = imageRef.current;
    if (image?.complete && image.naturalWidth === 0) onErrorHandler();
  }, [onErrorHandler]);

  return { imageRef, loadState, onErrorHandler };
};
