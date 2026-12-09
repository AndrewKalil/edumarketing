import { useSchoolLogoUrl } from "~hooks";

import { COMPOSER_AUTHOR_CREST_SIZE } from "./ComposerAuthorCrest.constants";

// The school crest, from school data, in a round badge.
export const ComposerAuthorCrest = () => {
  const logoUrl = useSchoolLogoUrl();

  return (
    <span
      className="flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-[color:var(--color-primary)]"
      style={{ width: COMPOSER_AUTHOR_CREST_SIZE, height: COMPOSER_AUTHOR_CREST_SIZE }}
    >
      {logoUrl !== null && <img src={logoUrl} alt="" className="h-full w-full object-contain" />}
    </span>
  );
};
