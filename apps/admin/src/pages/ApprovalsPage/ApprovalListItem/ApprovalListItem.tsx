import { DraftStatus } from "@edumarketing/domain";
import { formatDateTime } from "@kalortech/shared-logic";
import { Tag } from "antd";
import { Link } from "react-router-dom";

import { REVIEW_DRAFT_QUERY_PARAM, SchoolRoutePath } from "~constants";

import { APPROVAL_STATUS_COPY, APPROVAL_STATUS_TAG_COLORS, APPROVAL_LIST_COPY } from "./ApprovalListItem.constants";
import styles from "./ApprovalListItem.module.scss";
import { getApprovalMeta } from "./ApprovalListItem.utils";
import type { ApprovalListItemProps } from "./ApprovalListItem.types";

// One draft. Only a submitted draft can be reviewed; the others are listed so an admin can see them.
export const ApprovalListItem = (props: ApprovalListItemProps) => {
  const { draft } = props;
  const { id, ownerName, status, submittedAt, createdAt } = draft;

  return (
    <li className={styles.row}>
      <div className={styles.details}>
        <strong>{ownerName ?? APPROVAL_LIST_COPY.someone}</strong>
        <span className={styles.meta}>{getApprovalMeta(draft)}</span>
        {draft.note ? <span className={styles.note}>{`${APPROVAL_LIST_COPY.note} ${draft.note}`}</span> : null}
        <span className={styles.meta}>{formatDateTime(submittedAt ?? createdAt)}</span>
      </div>
      <Tag color={APPROVAL_STATUS_TAG_COLORS[status]}>{APPROVAL_STATUS_COPY[status]}</Tag>
      {status === DraftStatus.Submitted ? (
        <Link className={styles.link} to={`../${SchoolRoutePath.Review}?${REVIEW_DRAFT_QUERY_PARAM}=${id}`}>
          {APPROVAL_LIST_COPY.review}
        </Link>
      ) : null}
      {status === DraftStatus.Conflicted ? (
        <Link className={styles.link} to={`../${SchoolRoutePath.Conflicts}?${REVIEW_DRAFT_QUERY_PARAM}=${id}`}>
          {APPROVAL_LIST_COPY.resolve}
        </Link>
      ) : null}
    </li>
  );
};
