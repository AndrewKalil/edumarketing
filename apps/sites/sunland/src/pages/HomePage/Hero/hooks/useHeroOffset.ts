import { useEffect, useRef } from "react";

import { HERO_OFFSET_VAR } from "../Hero.constants";

// Measures everything above the hero (top bar, masthead, notice strip) so its bottom lands on the fold.
export const useHeroOffset = () => {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const onResizeHandler = () => {
      const offset = hero.getBoundingClientRect().top + window.scrollY;
      hero.style.setProperty(HERO_OFFSET_VAR, `${offset}px`);
    };

    onResizeHandler();
    const observer = new ResizeObserver(onResizeHandler);
    observer.observe(document.body);
    window.addEventListener("resize", onResizeHandler);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", onResizeHandler);
    };
  }, []);

  return heroRef;
};
