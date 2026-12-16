import { Modal } from "antd";

import { DialogDoneFooter } from "../DialogDoneFooter";
import { ANNOUNCEMENT_COMPOSER_COPY, ANNOUNCEMENT_COMPOSER_WIDTH } from "./AnnouncementComposer.constants";
import { useAnnouncementComposer } from "./AnnouncementComposer.hooks";
import { ComposerActions } from "./ComposerActions";
import { ComposerAddBar } from "./ComposerAddBar";
import { ComposerExtras } from "./ComposerExtras";
import { ComposerFields } from "./ComposerFields";
import { ComposerPhoto } from "./ComposerPhoto";
import { ComposerSchedule } from "./ComposerSchedule";
import { PostPreview } from "./PostPreview";
import type { AnnouncementComposerProps } from "./AnnouncementComposer.types";

// Announcements are written like posts: one dialog, fields on the left, the post as families see it on the right.
export const AnnouncementComposer = (props: AnnouncementComposerProps) => {
  const { announcementId } = props;
  const {
    entry,
    isLoading,
    hasOtherLivePinned,
    currentWelcome,
    isLinkOpen,
    isDocumentOpen,
    onCloseHandler,
    onToggleLinkHandler,
    onToggleDocumentHandler,
  } = useAnnouncementComposer(props);

  return (
    <Modal
      open={announcementId !== null && (isLoading || entry !== null)}
      title={entry?.isNew === false ? ANNOUNCEMENT_COMPOSER_COPY.editTitle : ANNOUNCEMENT_COMPOSER_COPY.newTitle}
      width={ANNOUNCEMENT_COMPOSER_WIDTH}
      destroyOnHidden
      onCancel={onCloseHandler}
      footer={
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          {entry !== null && <ComposerActions announcement={entry.announcement} isNew={entry.isNew} status={entry.status} />}
          <div className="sm:flex-1">
            <DialogDoneFooter onDone={onCloseHandler} />
          </div>
        </div>
      }
    >
      {entry !== null && (
        <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="flex min-w-0 flex-col gap-5">
            <ComposerFields announcement={entry.announcement} />
            <ComposerPhoto announcement={entry.announcement} />
            <ComposerAddBar
              announcement={entry.announcement}
              isLinkOpen={isLinkOpen}
              isDocumentOpen={isDocumentOpen}
              currentWelcome={currentWelcome}
              onToggleLink={onToggleLinkHandler}
              onToggleDocument={onToggleDocumentHandler}
            />
            <ComposerExtras announcement={entry.announcement} isLinkOpen={isLinkOpen} isDocumentOpen={isDocumentOpen} />
            <ComposerSchedule announcement={entry.announcement} hasOtherLivePinned={hasOtherLivePinned} />
          </div>
          <div className="min-w-0">
            <PostPreview announcement={entry.announcement} />
          </div>
        </div>
      )}
    </Modal>
  );
};
