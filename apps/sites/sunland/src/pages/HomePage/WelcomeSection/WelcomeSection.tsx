import cn from "classnames";

import { DEFAULT_PORTRAIT_POSITION, Markdown, Photo, PhotoRatio, Section } from "~components";
import { getImageSrcSet, getImageUrl } from "~services";
import ui from "~styles/ui.module.scss";

import styles from "./WelcomeSection.module.scss";
import type { WelcomeSectionProps } from "./WelcomeSection.types";

// The announcement staff marked as the home welcome: photo (its description is the caption), headline,
// subtitle, then the text with any links it holds.
export const WelcomeSection = (props: WelcomeSectionProps) => {
  const { announcement, band } = props;
  const { title, subtitle, bodyMd, imagePath, imageAlt, imagePosition } = announcement;

  return (
    <Section band={band} className={cn(imagePath && ui.split48)}>
      {imagePath && (
        <Photo
          alt={imageAlt ?? ""}
          caption={imageAlt || undefined}
          position={imagePosition ?? DEFAULT_PORTRAIT_POSITION}
          ratio={PhotoRatio.Portrait}
          sizes="(max-width: 960px) 100vw, 380px"
          src={getImageUrl(imagePath)}
          srcSet={getImageSrcSet(imagePath)}
        />
      )}
      <div className={cn(!imagePath && styles.measure)}>
        {title && <h2 className={ui.h2}>{title}</h2>}
        {subtitle && <p className={ui.lede}>{subtitle}</p>}
        {bodyMd && <Markdown className={styles.body} text={bodyMd} />}
      </div>
    </Section>
  );
};
