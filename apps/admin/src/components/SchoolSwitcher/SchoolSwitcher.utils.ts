import type { MenuProps } from "antd";

import { ACCESS_COPY } from "~services";
import type { SchoolAccess } from "~services";

export const buildSchoolMenuItems = (
  schoolAccesses: SchoolAccess[],
): NonNullable<MenuProps["items"]> =>
  schoolAccesses.map(({ school }) => ({
    key: school.slug,
    label: school.isActive ? school.name : `${school.name} (${ACCESS_COPY.inactive})`,
  }));
