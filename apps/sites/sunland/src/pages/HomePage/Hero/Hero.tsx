import cn from "classnames";

import { SmartImage } from "~components";
import { useSchool } from "~providers";
import { getImageSrcSet, getImageUrl } from "~services";
import ui from "~styles/ui.module.scss";

import { DEFAULT_HERO_POSITION, LONG_TITLE_LENGTH } from "./Hero.constants";
import { useHeroOffset } from "./Hero.hooks";
import styles from "./Hero.module.scss";
import { getHeroText } from "./Hero.utils";
import { HeroCrest } from "./HeroCrest";

// Brand colour, then the faded background photo, then the crest watermark, then the theme.
export const Hero = () => {
  const school = useSchool();
  const heroRef = useHeroOffset();
  const { heroImagePath, heroImageAlt, heroImagePosition } = school;
  const { title, subtitle } = getHeroText(school);

  return (
    <section className={styles.hero} ref={heroRef}>
      {heroImagePath && (
        <div className={styles.photo}>
          <SmartImage
            alt={heroImageAlt ?? ""}
            isPriority
            key={heroImagePath}
            position={heroImagePosition ?? DEFAULT_HERO_POSITION}
            sizes="100vw"
            src={getImageUrl(heroImagePath)}
            srcSet={getImageSrcSet(heroImagePath)}
          />
        </div>
      )}
      <HeroCrest />
      <div className={styles.text}>
        <div className={ui.wrap}>
          <h1 className={cn(styles.title, title.length > LONG_TITLE_LENGTH && styles.longTitle)}>{title}</h1>
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        </div>
      </div>
    </section>
  );
};
