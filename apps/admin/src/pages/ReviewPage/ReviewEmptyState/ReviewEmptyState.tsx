import { Empty } from "antd";
import { Link } from "react-router-dom";

import { SchoolRoutePath } from "~constants";

import { REVIEW_EMPTY_COPY } from "./ReviewEmptyState.constants";

export const ReviewEmptyState = () => (
  <Empty description={REVIEW_EMPTY_COPY.title}>
    <p className="m-0 text-[color:var(--color-muted)]">{REVIEW_EMPTY_COPY.hint}</p>
    <Link to={`../${SchoolRoutePath.Dashboard}`}>{REVIEW_EMPTY_COPY.back}</Link>
  </Empty>
);
