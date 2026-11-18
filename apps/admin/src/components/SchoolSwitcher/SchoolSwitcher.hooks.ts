import { useCallback, useMemo } from "react";
import { generatePath } from "@kalortech/shared-logic";
import { useNavigate, useParams } from "react-router-dom";
import type { MenuProps } from "antd";

import { AppRoute, SCHOOL_SLUG_PARAM } from "~constants";
import { useMembershipsQuery } from "~hooks";

import { buildSchoolMenuItems } from "./SchoolSwitcher.utils";

export const useSchoolSwitcher = () => {
  const navigate = useNavigate();
  const params = useParams();
  const currentSchoolSlug = params[SCHOOL_SLUG_PARAM];
  const { schoolAccesses } = useMembershipsQuery();

  const onMenuClickHandler: NonNullable<MenuProps["onClick"]> = useCallback(
    (info) => {
      navigate(
        generatePath(AppRoute.SchoolDashboard, { [SCHOOL_SLUG_PARAM]: info.key }),
      );
    },
    [navigate],
  );

  const menu: MenuProps = useMemo(
    () => ({
      items: buildSchoolMenuItems(schoolAccesses),
      selectable: true,
      selectedKeys: currentSchoolSlug ? [currentSchoolSlug] : [],
      onClick: onMenuClickHandler,
    }),
    [schoolAccesses, currentSchoolSlug, onMenuClickHandler],
  );

  const currentSchoolName = schoolAccesses.find(
    (access) => access.school.slug === currentSchoolSlug,
  )?.school.name;

  return {
    menu,
    currentSchoolName,
    isVisible: schoolAccesses.length > 1,
  };
};
