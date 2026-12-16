import { getPersonDisplayName } from "@edumarketing/domain";

import { DEFAULT_PORTRAIT_POSITION, Photo, PhotoRatio, StaffInitials } from "~components";
import { getImageSrcSet, getImageUrl } from "~services";

import styles from "./LeaderCard.module.scss";
import type { LeaderCardProps } from "./LeaderCard.types";

// A small round portrait with the name and role centred underneath; on a narrow screen they sit beside it.
export const LeaderCard = (props: LeaderCardProps) => {
  const { person } = props;
  const { imagePath, imageAlt, imagePosition, fullName, title } = person;

  return (
    <div className={styles.card}>
      <div className={styles.photo}>
        <Photo
          alt={imageAlt ?? ""}
          fallback={<StaffInitials fullName={fullName} />}
          position={imagePosition ?? DEFAULT_PORTRAIT_POSITION}
          ratio={PhotoRatio.Square}
          sizes="160px"
          src={imagePath ? getImageUrl(imagePath) : null}
          srcSet={imagePath ? getImageSrcSet(imagePath) : undefined}
        />
      </div>
      <b className={styles.name}>{getPersonDisplayName(person)}</b>
      {title && <span className={styles.role}>{title}</span>}
    </div>
  );
};
