import { useCallback, useEffect, useState } from "react";
import type { FocusEvent, MouseEvent } from "react";

import { useIsHydrated } from "~hooks";

import { HERO_AUTOPLAY_MS, REDUCED_MOTION_QUERY } from "../Hero.constants";
import { getNextIndex, getPreviousIndex } from "../Hero.utils";

// Slide 0 is the hero itself; slides 1..n are the announcements.
// Autoplay starts after hydration and stops on hover, focus, a hidden tab and reduced motion.
export const useHeroSlides = (announcementCount: number) => {
  const isHydrated = useIsHydrated();
  const slideCount = announcementCount + 1;
  const [requestedIndex, setRequestedIndex] = useState(0);
  const [isManual, setIsManual] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(false);
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const activeIndex = requestedIndex % slideCount;
  const isPaused = isHovered || isFocused || isTabHidden || isReducedMotion;

  const goTo = useCallback((index: number) => {
    setRequestedIndex(index);
    setIsManual(true);
  }, []);

  const onPreviousHandler = useCallback(() => goTo(getPreviousIndex(activeIndex, slideCount)), [activeIndex, goTo, slideCount]);
  const onNextHandler = useCallback(() => goTo(getNextIndex(activeIndex, slideCount)), [activeIndex, goTo, slideCount]);
  const onSelectHandler = useCallback(
    (event: MouseEvent<HTMLButtonElement>) => goTo(Number(event.currentTarget.dataset.index)),
    [goTo],
  );
  const onPointerEnterHandler = useCallback(() => setIsHovered(true), []);
  const onPointerLeaveHandler = useCallback(() => setIsHovered(false), []);
  // Only keyboard focus pauses: a mouse click on a dot must not freeze autoplay.
  const onFocusHandler = useCallback((event: FocusEvent<HTMLElement>) => {
    setIsFocused(event.target.matches(":focus-visible"));
  }, []);
  const onBlurHandler = useCallback((event: FocusEvent<HTMLElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setIsFocused(false);
  }, []);

  useEffect(() => {
    const query = window.matchMedia(REDUCED_MOTION_QUERY);
    const onVisibilityChangeHandler = () => setIsTabHidden(document.hidden);
    const onMotionChangeHandler = () => setIsReducedMotion(query.matches);

    onVisibilityChangeHandler();
    onMotionChangeHandler();
    document.addEventListener("visibilitychange", onVisibilityChangeHandler);
    query.addEventListener("change", onMotionChangeHandler);

    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChangeHandler);
      query.removeEventListener("change", onMotionChangeHandler);
    };
  }, []);

  // Depends on activeIndex so any change (timer or manual) restarts the full delay.
  useEffect(() => {
    if (!isHydrated || slideCount < 2 || isPaused) return undefined;
    const timer = setTimeout(() => setRequestedIndex(getNextIndex(activeIndex, slideCount)), HERO_AUTOPLAY_MS);
    return () => clearTimeout(timer);
  }, [activeIndex, isHydrated, isPaused, slideCount]);

  return {
    activeIndex,
    slideCount,
    isHydrated,
    isManual,
    onPreviousHandler,
    onNextHandler,
    onSelectHandler,
    onPointerEnterHandler,
    onPointerLeaveHandler,
    onFocusHandler,
    onBlurHandler,
  };
};
