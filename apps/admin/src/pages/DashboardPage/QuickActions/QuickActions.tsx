import { Link } from "react-router-dom";

import { NAVIGATION_ICON_SIZE, NAVIGATION_ICON_STROKE_WIDTH } from "~constants";
import { useCurrentSchool } from "~hooks";

import { DashboardCard } from "../DashboardCard";
import { getSectionLinks } from "../DashboardPage.utils";
import { QUICK_ACTIONS_TITLE } from "./QuickActions.constants";
import type { SectionsProps } from "../DashboardPage.types";

export const QuickActions = (props: SectionsProps) => {
  const { sections } = props;
  const { getSchoolPath } = useCurrentSchool();
  const links = getSectionLinks(sections);

  if (links.length === 0) return null;

  return (
    <DashboardCard title={QUICK_ACTIONS_TITLE}>
      <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
        {links.map((link) => (
          <li key={link.key}>
            <Link
              to={getSchoolPath(link.path)}
              className="inline-flex items-center gap-2 rounded-md border border-[color:var(--color-line)] px-3 py-2 text-sm font-medium text-[color:var(--color-ink)] no-underline hover:bg-[color:var(--color-tint-hover)]"
            >
              <link.icon size={NAVIGATION_ICON_SIZE} strokeWidth={NAVIGATION_ICON_STROKE_WIDTH} aria-hidden />
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </DashboardCard>
  );
};
