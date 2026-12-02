import { useCallback, useEffect, useRef, useState } from "react";

import { AUTO_ADVANCE_MS, CarouselDirection, REDUCED_MOTION_QUERY } from "./useCarousel.constants";
import { getScrollTarget } from "./useCarousel.utils";

// Scrolling is native (CSS scroll snap); this only adds the buttons and the timed advance.
export const useCarousel = () => {
  const trackRef = useRef<HTMLUListElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const move = useCallback((direction: CarouselDirection) => {
    const track = trackRef.current;
    if (!track) return;
    const isReduced = window.matchMedia(REDUCED_MOTION_QUERY).matches;
    track.scrollTo({ left: getScrollTarget(track, direction), behavior: isReduced ? "auto" : "smooth" });
  }, []);

  const onPreviousHandler = useCallback(() => move(CarouselDirection.Previous), [move]);
  const onNextHandler = useCallback(() => move(CarouselDirection.Next), [move]);
  const onPointerEnterHandler = useCallback(() => setIsHovered(true), []);
  const onPointerLeaveHandler = useCallback(() => setIsHovered(false), []);
  const onFocusHandler = useCallback(() => setIsFocused(true), []);
  const onBlurHandler = useCallback(() => setIsFocused(false), []);

  useEffect(() => {
    if (isHovered || isFocused || window.matchMedia(REDUCED_MOTION_QUERY).matches) return undefined;
    const timer = setInterval(onNextHandler, AUTO_ADVANCE_MS);
    return () => clearInterval(timer);
  }, [isFocused, isHovered, onNextHandler]);

  return {
    trackRef,
    onPreviousHandler,
    onNextHandler,
    onPointerEnterHandler,
    onPointerLeaveHandler,
    onFocusHandler,
    onBlurHandler,
  };
};
