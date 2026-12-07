import { generatePath } from "@kalortech/shared-logic";
import { Link } from "react-router-dom";

import { CardSection } from "~components";
import { AppRoute, SCHOOL_SLUG_PARAM } from "~constants";

import { SCHOOL_LINKS, SCHOOL_LINKS_COPY } from "./SchoolLinksCard.constants";
import type { SchoolLinksCardProps } from "./SchoolLinksCard.types";

export const SchoolLinksCard = (props: SchoolLinksCardProps) => {
  const { schoolSlug } = props;
  const schoolPath = generatePath(AppRoute.School, { [SCHOOL_SLUG_PARAM]: schoolSlug });

  return (
    <CardSection title={SCHOOL_LINKS_COPY.title} description={SCHOOL_LINKS_COPY.description}>
      <ul className="m-0 flex list-none flex-col gap-2 p-0 text-sm">
        {SCHOOL_LINKS.map((link) => (
          <li key={link.path}>
            <Link to={`${schoolPath}/${link.path}`}>{link.label}</Link>
          </li>
        ))}
      </ul>
    </CardSection>
  );
};
