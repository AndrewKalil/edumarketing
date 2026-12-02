import { getPersonDisplayName, getPersonTitle } from "@edumarketing/domain";
import cn from "classnames";
import { Link } from "react-router-dom";

import { DEFAULT_PORTRAIT_POSITION, Photo, PhotoRatio, Section } from "~components";
import { WELCOME_COPY } from "~constants/copy/home";
import { getImageSrcSet, getImageUrl } from "~services";
import ui from "~styles/ui.module.scss";

import styles from "./WelcomeSection.module.scss";
import type { WelcomeSectionProps } from "./WelcomeSection.types";

export const WelcomeSection = (props: WelcomeSectionProps) => {
  const { principal, band } = props;
  const { imagePath, imageAlt, imagePosition } = principal;
  const displayName = getPersonDisplayName(principal);

  return (
    <Section band={band} className={cn(imagePath && ui.split48)}>
      {imagePath && (
        <Photo
          alt={imageAlt ?? ""}
          caption={
            <>
              <b>{displayName}</b>, {getPersonTitle(principal).toLowerCase()}
            </>
          }
          position={imagePosition ?? DEFAULT_PORTRAIT_POSITION}
          ratio={PhotoRatio.Portrait}
          sizes="(max-width: 960px) 100vw, 380px"
          src={getImageUrl(imagePath)}
          srcSet={getImageSrcSet(imagePath)}
        />
      )}
      <div className={cn(!imagePath && styles.measure)}>
        <h2 className={ui.h2}>
          {WELCOME_COPY.headingPrefix} {displayName}
        </h2>
        <p className={ui.lede}>{WELCOME_COPY.lede}</p>
        <div className={styles.body}>
          {WELCOME_COPY.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <p className={styles.link}>
          <Link className={ui.more} to={WELCOME_COPY.link.to}>
            {WELCOME_COPY.link.label}
          </Link>
        </p>
      </div>
    </Section>
  );
};
