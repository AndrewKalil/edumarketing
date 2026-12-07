import { CONTACT_COPY } from "~constants/copy/contact";

import { GOOGLE_MAPS_SEARCH_URL } from "./MapEmbed.constants";
import styles from "./MapEmbed.module.scss";
import type { MapEmbedProps } from "./MapEmbed.types";

// Hidden when the school has no map URL, with no placeholder (design system 6.10).
export const MapEmbed = (props: MapEmbedProps) => {
  const { address, mapEmbedUrl } = props;

  if (!mapEmbedUrl) return null;

  return (
    <div>
      <div className={styles.frame}>
        <iframe className={styles.iframe} loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={mapEmbedUrl} title={CONTACT_COPY.mapTitle} />
      </div>
      {address && (
        <p className={styles.link}>
          <a href={`${GOOGLE_MAPS_SEARCH_URL}${encodeURIComponent(address)}`} rel="noreferrer" target="_blank">
            {CONTACT_COPY.mapLink}
          </a>
        </p>
      )}
    </div>
  );
};
