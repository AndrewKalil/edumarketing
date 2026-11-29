import { Link } from "react-router-dom";

import { SchoolRoutePath } from "~constants";
import { useCurrentSchool } from "~hooks";

import { ACADEMICS_PAGE_COPY } from "../AcademicsPage.constants";

// The website text that lives elsewhere (intro, section headings, notes) and how placeholders look.
export const AcademicsInfoStrip = () => {
  const { getSchoolPath } = useCurrentSchool();

  return (
    <section className="flex flex-wrap items-center gap-x-6 gap-y-1 rounded-lg border border-solid border-[color:var(--color-line)] bg-[color:var(--color-white)] px-4 py-3 text-sm text-[color:var(--color-ink-2)]">
      <span>
        {ACADEMICS_PAGE_COPY.stripPageText}{" "}
        <Link
          to={getSchoolPath(SchoolRoutePath.PageText)}
          aria-label={ACADEMICS_PAGE_COPY.stripPageTextLinkLabel}
          className="font-medium text-[color:var(--color-primary)] underline underline-offset-4"
        >
          {ACADEMICS_PAGE_COPY.stripPageTextLink}
        </Link>
        .
      </span>
      <span className="text-[color:var(--color-muted)]">{ACADEMICS_PAGE_COPY.stripPlaceholder}</span>
    </section>
  );
};
