import type { MouseEventHandler } from "react";

export interface HeroControlsProps {
  activeIndex: number;
  slideCount: number;
  onNext: () => void;
  onPrevious: () => void;
  onSelect: MouseEventHandler<HTMLButtonElement>;
}
