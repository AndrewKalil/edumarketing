import { formatDate, generatePath } from "@kalortech/shared-logic";
import { Tag } from "antd";
import { Link } from "react-router-dom";

import { AppRoute, SCHOOL_SLUG_PARAM } from "~constants";
import { SCHOOL_PLAN_LABELS } from "~services";
import { formatBytes } from "~utils";

import { SCHOOLS_PAGE_COPY } from "../SchoolsPage.constants";
import type { SchoolRowProps } from "./SchoolRow.types";

export const SchoolRow = (props: SchoolRowProps) => {
  const { school } = props;
  const { slug, name, plan, isActive, primaryHostname, bytesUsed, lastPublishAt } = school;

  return (
    <tr>
      <td>
        <Link to={generatePath(AppRoute.PlatformSchoolDetail, { [SCHOOL_SLUG_PARAM]: slug })}>{name}</Link>
      </td>
      <td>{SCHOOL_PLAN_LABELS[plan]}</td>
      <td>{primaryHostname ?? SCHOOLS_PAGE_COPY.noDomain}</td>
      <td>{formatBytes(bytesUsed)}</td>
      <td>
        <Tag color={isActive ? "success" : "default"}>
          {isActive ? SCHOOLS_PAGE_COPY.statusLive : SCHOOLS_PAGE_COPY.statusOff}
        </Tag>
      </td>
      <td>{lastPublishAt ? formatDate(lastPublishAt) : SCHOOLS_PAGE_COPY.neverPublished}</td>
    </tr>
  );
};
