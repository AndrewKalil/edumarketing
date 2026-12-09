import cn from "classnames";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { range } from "ramda";

import { HERO_COPY } from "~constants/copy/home";

import styles from "./HeroControls.module.scss";
import { getDotLabel } from "./HeroControls.utils";
import type { HeroControlsProps } from "./HeroControls.types";

export const HeroControls = (props: HeroControlsProps) => {
  const { activeIndex, slideCount, onNext, onPrevious, onSelect } = props;

  return (
    <div aria-label={HERO_COPY.controlsLabel} className={styles.controls} role="group">
      <button aria-label={HERO_COPY.previous} className={styles.arrow} onClick={onPrevious} type="button">
        <ChevronLeft aria-hidden="true" size={22} />
      </button>
      {range(0, slideCount).map((index) => (
        <button
          aria-current={index === activeIndex}
          aria-label={getDotLabel(index, slideCount)}
          className={cn(styles.dotButton, index === activeIndex && styles.dotActive)}
          data-index={index}
          key={index}
          onClick={onSelect}
          type="button"
        >
          <span aria-hidden="true" className={styles.dot} />
        </button>
      ))}
      <button aria-label={HERO_COPY.next} className={styles.arrow} onClick={onNext} type="button">
        <ChevronRight aria-hidden="true" size={22} />
      </button>
    </div>
  );
};
