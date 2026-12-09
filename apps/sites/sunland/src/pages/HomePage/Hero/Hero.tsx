import cn from "classnames";

import { SmartImage } from "~components";
import { HERO_COPY } from "~constants/copy/home";
import { useSchool } from "~providers";
import { getImageSrcSet, getImageUrl } from "~services";

import { DEFAULT_HERO_POSITION } from "./Hero.constants";
import styles from "./Hero.module.scss";
import { HeroAnnouncementSlide } from "./HeroAnnouncementSlide";
import { HeroControls } from "./HeroControls";
import { HeroCrest } from "./HeroCrest";
import { HeroIntroSlide } from "./HeroIntroSlide";
import { useHeroOffset, useHeroSlides } from "./hooks";
import type { HeroProps } from "./Hero.types";

// Brand colour, then the faded background photo, then the crest watermark, then the slides:
// the hero first, then the newest announcements.
export const Hero = (props: HeroProps) => {
  const { announcements } = props;
  const { heroImagePath, heroImageAlt, heroImagePosition } = useSchool();
  const heroRef = useHeroOffset();
  const {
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
  } = useHeroSlides(announcements.length);
  const hasSlides = announcements.length > 0;

  return (
    <section
      aria-label={hasSlides ? HERO_COPY.regionLabel : undefined}
      aria-roledescription={hasSlides ? HERO_COPY.carouselRole : undefined}
      className={cn(styles.hero, hasSlides && styles.withSlides)}
      onBlur={onBlurHandler}
      onFocus={onFocusHandler}
      onPointerEnter={onPointerEnterHandler}
      onPointerLeave={onPointerLeaveHandler}
      ref={heroRef}
    >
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
      {/* Announcement slides are added after hydration so the built page holds only the hero slide. */}
      <div aria-atomic="true" aria-live={isManual ? "polite" : "off"} className={styles.slides}>
        <HeroIntroSlide
          hasControls={hasSlides}
          isActive={activeIndex === 0}
          label={hasSlides ? `1 of ${slideCount}` : null}
        />
        {isHydrated &&
          announcements.map((announcement, index) => (
            <HeroAnnouncementSlide
              announcement={announcement}
              isActive={activeIndex === index + 1}
              key={announcement.id}
              label={`${index + 2} of ${slideCount}`}
            />
          ))}
      </div>
      {hasSlides && (
        <HeroControls
          activeIndex={activeIndex}
          onNext={onNextHandler}
          onPrevious={onPreviousHandler}
          onSelect={onSelectHandler}
          slideCount={slideCount}
        />
      )}
    </section>
  );
};
