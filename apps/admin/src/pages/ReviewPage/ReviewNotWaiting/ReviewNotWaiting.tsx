import { Empty } from "antd";
import { Link } from "react-router-dom";

import { SchoolRoutePath } from "~constants";

import { REVIEW_NOT_WAITING_COPY } from "./ReviewNotWaiting.constants";

// The draft was recalled, clashed, discarded or published while the admin was looking at it.
export const ReviewNotWaiting = () => (
  <Empty description={REVIEW_NOT_WAITING_COPY.title}>
    <Link to={`../${SchoolRoutePath.Approvals}`}>{REVIEW_NOT_WAITING_COPY.back}</Link>
  </Empty>
);
