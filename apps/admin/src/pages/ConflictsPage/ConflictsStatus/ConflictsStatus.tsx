import { Empty } from "antd";
import { Link } from "react-router-dom";

import { PageLoader } from "~components";
import { SchoolRoutePath } from "~constants";

import { CONFLICTS_PAGE_COPY } from "../ConflictsPage.constants";
import type { ConflictsStatusProps } from "./ConflictsStatus.types";

// Loading, failed, or nothing clashes (any more).
export const ConflictsStatus = (props: ConflictsStatusProps) => {
  const { isLoading, isError } = props;

  if (isLoading) return <PageLoader label={CONFLICTS_PAGE_COPY.loading} />;

  return (
    <Empty description={isError ? CONFLICTS_PAGE_COPY.failed : CONFLICTS_PAGE_COPY.empty}>
      <Link to={`../${SchoolRoutePath.Approvals}`}>{CONFLICTS_PAGE_COPY.back}</Link>
    </Empty>
  );
};
