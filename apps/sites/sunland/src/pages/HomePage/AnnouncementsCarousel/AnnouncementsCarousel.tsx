import cn from "classnames";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

import { Section } from "~components";
import { ANNOUNCEMENTS_COPY } from "~constants/copy/home";
import ui from "~styles/ui.module.scss";

import styles from "./AnnouncementsCarousel.module.scss";
import { AnnouncementSlide } from "./AnnouncementSlide";
import { useCarousel } from "./useCarousel";
import type { AnnouncementsCarouselProps } from "./AnnouncementsCarousel.types";

export const AnnouncementsCarousel = (props: AnnouncementsCarouselProps) => {
  const { announcements, band } = props;
  const {
    trackRef,
    onPreviousHandler,
    onNextHandler,
    onPointerEnterHandler,
    onPointerLeaveHandler,
    onFocusHandler,
    onBlurHandler,
  } = useCarousel();

  return (
    <Section band={band}>
      <div
        onBlur={onBlurHandler}
        onFocus={onFocusHandler}
        onPointerEnter={onPointerEnterHandler}
        onPointerLeave={onPointerLeaveHandler}
      >
        <div className={styles.header}>
          <h2 className={cn(ui.h2, styles.heading)}>{ANNOUNCEMENTS_COPY.heading}</h2>
          {announcements.length > 1 && (
            <div className={styles.controls}>
              <button
                aria-label={ANNOUNCEMENTS_COPY.previous}
                className={styles.control}
                onClick={onPreviousHandler}
                type="button"
              >
                <ChevronLeft aria-hidden="true" size={20} />
              </button>
              <button aria-label={ANNOUNCEMENTS_COPY.next} className={styles.control} onClick={onNextHandler} type="button">
                <ChevronRight aria-hidden="true" size={20} />
              </button>
            </div>
          )}
        </div>
        <ul className={styles.track} ref={trackRef}>
          {announcements.map((announcement) => (
            <AnnouncementSlide announcement={announcement} key={announcement.id} />
          ))}
        </ul>
      </div>
      <p className={styles.all}>
        <Link className={ui.more} to={ANNOUNCEMENTS_COPY.link.to}>
          {ANNOUNCEMENTS_COPY.link.label}
        </Link>
      </p>
    </Section>
  );
};
