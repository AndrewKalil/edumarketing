import { Link } from "react-router-dom";

import { NAVIGATION_ICON_STROKE_WIDTH } from "~constants";
import { useCurrentSchool } from "~hooks";

import { getSectionLinks } from "../DashboardPage.utils";
import { SECTION_TILE_ICON_SIZE, SECTION_TILES_TITLE } from "./SectionTiles.constants";
import type { SectionsProps } from "../DashboardPage.types";

// Large tiles, one per section the person works in. Single column on a phone.
export const SectionTiles = (props: SectionsProps) => {
  const { sections } = props;
  const { getSchoolPath } = useCurrentSchool();

  return (
    <section aria-label={SECTION_TILES_TITLE} className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {getSectionLinks(sections).map((link) => (
        <Link
          key={link.key}
          to={getSchoolPath(link.path)}
          className="flex min-h-24 items-center gap-3 rounded-lg border border-[color:var(--color-line)] bg-[color:var(--color-white)] p-4 text-lg font-semibold text-[color:var(--color-ink)] no-underline hover:bg-[color:var(--color-tint-hover)]"
        >
          <link.icon size={SECTION_TILE_ICON_SIZE} strokeWidth={NAVIGATION_ICON_STROKE_WIDTH} aria-hidden />
          <span>{link.label}</span>
        </Link>
      ))}
    </section>
  );
};
