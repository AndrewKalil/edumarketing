import { Button } from "antd";

import { ConflictRow } from "./ConflictRow";
import { CONFLICTS_PAGE_COPY } from "./ConflictsPage.constants";
import { useConflictsPage } from "./ConflictsPage.hooks";
import styles from "./ConflictsPage.module.scss";
import { ConflictsStatus } from "./ConflictsStatus";

// The clashes in one draft: published value next to the draft value. Admins choose; the owner only reads.
export const ConflictsPage = () => {
  const {
    ownerName,
    items,
    choices,
    canResolve,
    isLoading,
    isError,
    isResolving,
    resolvedCount,
    isAllChosen,
    onChoiceChangeHandler,
    onResolveAllHandler,
  } = useConflictsPage();

  if (isLoading || isError || items.length === 0) {
    return <ConflictsStatus isLoading={isLoading} isError={isError} />;
  }

  return (
    <div className={styles.page}>
      {ownerName ? <strong>{CONFLICTS_PAGE_COPY.draftOf(ownerName)}</strong> : null}
      <p className={styles.hint}>{canResolve ? CONFLICTS_PAGE_COPY.adminHint : CONFLICTS_PAGE_COPY.ownerHint}</p>
      <ul className={styles.list}>
        {items.map((item) => (
          <ConflictRow
            key={item.key}
            item={item}
            choice={choices[item.key]}
            isReadonly={!canResolve}
            isDisabled={isResolving}
            onChange={onChoiceChangeHandler}
          />
        ))}
      </ul>
      {canResolve ? (
        <div className={styles.actions}>
          <Button type="primary" disabled={!isAllChosen} loading={isResolving} onClick={onResolveAllHandler}>
            {isResolving ? CONFLICTS_PAGE_COPY.resolving(resolvedCount, items.length) : CONFLICTS_PAGE_COPY.resolveAll}
          </Button>
          {isAllChosen ? null : <span className={styles.hint}>{CONFLICTS_PAGE_COPY.chooseAll}</span>}
        </div>
      ) : null}
    </div>
  );
};
