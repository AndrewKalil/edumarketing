import { formatDateTime } from "@kalortech/shared-logic";
import { Link } from "react-router-dom";

import { REVIEW_DRAFT_QUERY_PARAM, SchoolRoutePath } from "~constants";
import { SECTION_LABELS } from "~services";

import { REVIEW_LINK_COPY } from "./ApprovalRow.constants";
import styles from "./ApprovalRow.module.scss";
import type { ApprovalRowProps } from "./ApprovalRow.types";

export const ApprovalRow = (props: ApprovalRowProps) => {
  const { draft, onReview } = props;
  const { id, authorName, sections, changeCount, submittedAt } = draft;

  return (
    <li className={styles.row}>
      <div className={styles.details}>
        <strong>{authorName}</strong>
        <span className={styles.meta}>
          {`${sections.map((section) => SECTION_LABELS[section]).join(", ")} · ${changeCount} changes · ${formatDateTime(submittedAt)}`}
        </span>
      </div>
      <Link
        className={styles.link}
        to={`${SchoolRoutePath.Review}?${REVIEW_DRAFT_QUERY_PARAM}=${id}`}
        onClick={onReview}
      >
        {REVIEW_LINK_COPY}
      </Link>
    </li>
  );
};
