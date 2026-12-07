import { generatePath } from "@kalortech/shared-logic";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import { CardSection } from "~components";
import { AppRoute, SCHOOL_SLUG_PARAM } from "~constants";

import { SCHOOL_LINKS, SCHOOL_LINKS_ARROW_SIZE, SCHOOL_LINKS_COPY } from "./SchoolLinksCard.constants";
import type { SchoolLinksCardProps } from "./SchoolLinksCard.types";

export const SchoolLinksCard = (props: SchoolLinksCardProps) => {
  const { schoolSlug } = props;
  const schoolPath = generatePath(AppRoute.School, { [SCHOOL_SLUG_PARAM]: schoolSlug });

  return (
    <CardSection title={SCHOOL_LINKS_COPY.title} description={SCHOOL_LINKS_COPY.description}>
      <ul className="m-0 flex list-none flex-col p-0 text-sm">
        {SCHOOL_LINKS.map((link) => (
          <li key={link.path}>
            <Link
              to={`${schoolPath}/${link.path}`}
              className="flex items-center justify-between gap-3 rounded px-2 py-2 underline underline-offset-4 hover:bg-[color:var(--color-tint-hover)]"
            >
              {link.label}
              <ArrowRight size={SCHOOL_LINKS_ARROW_SIZE} aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </CardSection>
  );
};
