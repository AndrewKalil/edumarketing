import { useCurrentSchool } from "~hooks";

import { ComposerAuthorCrest } from "../ComposerAuthorCrest";

// The school crest and name, from school data, as the post's author.
export const ComposerAuthor = () => {
  const { school } = useCurrentSchool();

  return (
    <div className="flex items-center gap-3">
      <ComposerAuthorCrest />
      <span className="font-semibold text-[color:var(--color-ink)]">{school?.name ?? ""}</span>
    </div>
  );
};
