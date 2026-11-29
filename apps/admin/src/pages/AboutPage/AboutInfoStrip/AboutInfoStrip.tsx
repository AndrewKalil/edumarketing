import { Link } from "react-router-dom";

import { SchoolRoutePath } from "~constants";
import { useCurrentSchool } from "~hooks";

import { ABOUT_PAGE_COPY } from "../AboutPage.constants";

// The website fields that live elsewhere (the page intro and headings) and how placeholders look.
export const AboutInfoStrip = () => {
  const { getSchoolPath } = useCurrentSchool();

  return (
    <section className="flex flex-wrap items-center gap-x-6 gap-y-1 rounded-lg border border-solid border-[color:var(--color-line)] bg-[color:var(--color-white)] px-4 py-3 text-sm text-[color:var(--color-ink-2)]">
      <span>
        {ABOUT_PAGE_COPY.stripPageText}{" "}
        <Link
          to={getSchoolPath(SchoolRoutePath.PageText)}
          aria-label={ABOUT_PAGE_COPY.stripPageTextLinkLabel}
          className="font-medium text-[color:var(--color-primary)] underline underline-offset-4"
        >
          {ABOUT_PAGE_COPY.stripPageTextLink}
        </Link>
      </span>
      <span className="text-[color:var(--color-muted)]">{ABOUT_PAGE_COPY.stripPlaceholder}</span>
    </section>
  );
};
