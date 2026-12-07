import { useCallback } from "react";
import { formatDate, generatePath } from "@kalortech/shared-logic";
import { Tag } from "antd";
import { ChevronRight } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import type { MouseEvent } from "react";

import { AppRoute, SCHOOL_SLUG_PARAM } from "~constants";
import { SCHOOL_PLAN_LABELS } from "~services";
import { formatBytes } from "~utils";

import { SCHOOLS_PAGE_COPY, SCHOOL_ROW_CHEVRON_SIZE } from "../SchoolsPage.constants";
import type { SchoolRowProps } from "./SchoolRow.types";

export const SchoolRow = (props: SchoolRowProps) => {
  const { school } = props;
  const { slug, name, plan, isActive, primaryHostname, bytesUsed, lastPublishAt } = school;
  const detailPath = generatePath(AppRoute.PlatformSchoolDetail, { [SCHOOL_SLUG_PARAM]: slug });
  const navigate = useNavigate();

  const onRowClickHandler = useCallback(() => navigate(detailPath), [navigate, detailPath]);
  const onLinkClickHandler = useCallback((event: MouseEvent) => event.stopPropagation(), []);

  return (
    <tr onClick={onRowClickHandler}>
      <td>
        <Link to={detailPath} onClick={onLinkClickHandler} className="font-medium">
          {name}
        </Link>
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
      <td className="w-6 text-[color:var(--color-muted)]">
        <ChevronRight size={SCHOOL_ROW_CHEVRON_SIZE} />
      </td>
    </tr>
  );
};
