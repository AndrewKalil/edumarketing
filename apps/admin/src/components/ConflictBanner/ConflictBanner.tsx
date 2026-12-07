import { Button } from "antd";
import { Link } from "react-router-dom";

import { DiscardDraftModal } from "~components/DiscardDraftModal";
import { LOCK_BANNER_TYPE, LockBanner } from "~components/LockBanner";
import { SchoolRoutePath } from "~constants";

import { CONFLICT_COPY } from "./ConflictBanner.constants";
import { useConflictBanner } from "./ConflictBanner.hooks";

// My draft clashes with something published meanwhile: read-only until an admin helps or I start from scratch.
export const ConflictBanner = () => {
  const { title, isOpen, isPending, onOpenHandler, onCloseHandler, onConfirmHandler } = useConflictBanner();

  return (
    <>
      <LockBanner
        type={LOCK_BANNER_TYPE.warning}
        title={title}
        action={
          <>
            <Link to={`../${SchoolRoutePath.Conflicts}`}>{CONFLICT_COPY.seeClashes}</Link>
            <Button size="small" onClick={onOpenHandler}>
              {CONFLICT_COPY.startOver}
            </Button>
          </>
        }
      />
      <DiscardDraftModal
        isOpen={isOpen}
        title={CONFLICT_COPY.modalTitle}
        body={CONFLICT_COPY.modalBody}
        confirmLabel={CONFLICT_COPY.startOver}
        isPending={isPending}
        onConfirm={onConfirmHandler}
        onCancel={onCloseHandler}
      />
    </>
  );
};
