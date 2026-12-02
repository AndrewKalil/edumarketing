import { getPersonDisplayName, getPersonTitle } from "@edumarketing/domain";

import { getImageSrcSet, getImageUrl } from "~services";

import { Photo, PhotoRatio } from "../Photo";
import { CrestFallback } from "./CrestFallback";
import { DEFAULT_PORTRAIT_POSITION } from "./PersonPortrait.constants";
import type { PersonPortraitProps } from "./PersonPortrait.types";

// A 4:5 yearbook portrait with name and role.
export const PersonPortrait = (props: PersonPortraitProps) => {
  const { person } = props;
  const { imagePath, imageAlt, imagePosition } = person;

  return (
    <Photo
      alt={imageAlt ?? ""}
      caption={
        <>
          <b>{getPersonDisplayName(person)}</b>
          <br />
          {getPersonTitle(person)}
        </>
      }
      fallback={<CrestFallback />}
      position={imagePosition ?? DEFAULT_PORTRAIT_POSITION}
      ratio={PhotoRatio.Portrait}
      sizes="(max-width: 960px) 50vw, 280px"
      src={imagePath ? getImageUrl(imagePath) : null}
      srcSet={imagePath ? getImageSrcSet(imagePath) : undefined}
    />
  );
};
