import { getPersonDisplayName, getPersonTitle } from "@edumarketing/domain";

import { DEFAULT_PORTRAIT_POSITION, Photo, PhotoRatio } from "~components";
import { getImageSrcSet, getImageUrl } from "~services";

import styles from "./StaffCard.module.scss";
import { StaffInitials } from "./StaffInitials";
import type { StaffCardProps } from "./StaffCard.types";

// A square portrait beside the name and role.
export const StaffCard = (props: StaffCardProps) => {
  const { person } = props;
  const { imagePath, imageAlt, imagePosition, fullName } = person;

  return (
    <Photo
      alt={imageAlt ?? ""}
      caption={
        <>
          <b className={styles.name}>{getPersonDisplayName(person)}</b>
          <span className={styles.role}>{getPersonTitle(person)}</span>
        </>
      }
      className={styles.card}
      fallback={<StaffInitials fullName={fullName} />}
      position={imagePosition ?? DEFAULT_PORTRAIT_POSITION}
      ratio={PhotoRatio.Square}
      sizes="120px"
      src={imagePath ? getImageUrl(imagePath) : null}
      srcSet={imagePath ? getImageSrcSet(imagePath) : undefined}
    />
  );
};
