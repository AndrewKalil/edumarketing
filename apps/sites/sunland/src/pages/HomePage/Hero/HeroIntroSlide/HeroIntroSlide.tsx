import cn from "classnames";

import { useSchool } from "~providers";
import ui from "~styles/ui.module.scss";

import { LONG_TITLE_LENGTH } from "../Hero.constants";
import { getHeroText } from "../Hero.utils";
import styles from "./HeroIntroSlide.module.scss";
import type { HeroIntroSlideProps } from "./HeroIntroSlide.types";

export const HeroIntroSlide = (props: HeroIntroSlideProps) => {
  const { hasControls, isActive, label } = props;
  const { title, subtitle } = getHeroText(useSchool());

  return (
    <div
      aria-label={label ?? undefined}
      aria-roledescription={label ? "slide" : undefined}
      className={cn(styles.slide, isActive && styles.active, hasControls && styles.withControls)}
      inert={!isActive}
      role={label ? "group" : undefined}
    >
      <div className={styles.text}>
        <div className={ui.wrap}>
          <h1 className={cn(styles.title, title.length > LONG_TITLE_LENGTH && styles.longTitle)}>{title}</h1>
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        </div>
      </div>
    </div>
  );
};
