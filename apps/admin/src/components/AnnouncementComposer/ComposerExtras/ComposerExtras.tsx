import { ANNOUNCEMENTS_TABLE, AnnouncementField } from "~services";

import { TextField } from "../../fields";
import { AttachmentPicker } from "../AttachmentPicker";
import { COMPOSER_EXTRAS_COPY } from "./ComposerExtras.constants";
import type { ComposerExtrasProps } from "./ComposerExtras.types";

// Link and attachment fields, shown once the add bar opens them or the post already has one.
export const ComposerExtras = (props: ComposerExtrasProps) => {
  const { announcement, isLinkOpen, isDocumentOpen } = props;
  const { id, linkUrl, documentId } = announcement;

  return (
    <>
      {isLinkOpen && (
        <TextField
          label={COMPOSER_EXTRAS_COPY.linkLabel}
          tableName={ANNOUNCEMENTS_TABLE}
          rowId={id}
          field={AnnouncementField.LinkUrl}
          effectiveValue={linkUrl}
          placeholder={COMPOSER_EXTRAS_COPY.linkPlaceholder}
        />
      )}
      {isDocumentOpen && <AttachmentPicker announcementId={id} documentId={documentId} />}
    </>
  );
};
