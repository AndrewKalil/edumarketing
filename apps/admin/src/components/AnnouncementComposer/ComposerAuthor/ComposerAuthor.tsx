import { useCurrentSchool, useSchoolLogoUrl } from "~hooks";

import { COMPOSER_AUTHOR_CREST_SIZE } from "./ComposerAuthor.constants";

// The school crest and name, from school data, as the post's author.
export const ComposerAuthor = () => {
  const { school } = useCurrentSchool();
  const logoUrl = useSchoolLogoUrl();

  return (
    <div className="flex items-center gap-3">
      <span
        className="flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-[color:var(--color-primary)]"
        style={{ width: COMPOSER_AUTHOR_CREST_SIZE, height: COMPOSER_AUTHOR_CREST_SIZE }}
      >
        {logoUrl !== null && <img src={logoUrl} alt="" className="h-full w-full object-contain" />}
      </span>
      <span className="font-semibold text-[color:var(--color-ink)]">{school?.name ?? ""}</span>
    </div>
  );
};
