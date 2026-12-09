import { Empty } from "antd";

import { PageLoader } from "~components";

import { ApprovalListItem } from "./ApprovalListItem";
import { APPROVALS_PAGE_COPY } from "./ApprovalsPage.constants";
import { useApprovalsPage } from "./ApprovalsPage.hooks";
import styles from "./ApprovalsPage.module.scss";

// Other people's drafts: the ones waiting for approval to review, and clashing or long-open ones as information.
export const ApprovalsPage = () => {
  const { drafts, isLoading } = useApprovalsPage();

  if (isLoading) return <PageLoader label={APPROVALS_PAGE_COPY.loading} />;

  return (
    <div className={styles.page}>
      <p className={styles.hint}>{APPROVALS_PAGE_COPY.hint}</p>
      {drafts.length === 0 ? (
        <Empty description={APPROVALS_PAGE_COPY.empty} />
      ) : (
        <ul className={styles.list}>
          {drafts.map((draft) => (
            <ApprovalListItem key={draft.id} draft={draft} />
          ))}
        </ul>
      )}
    </div>
  );
};
