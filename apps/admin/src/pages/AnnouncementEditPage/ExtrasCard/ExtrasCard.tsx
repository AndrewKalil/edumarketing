import { Card } from "antd";

import { ImageAspectRatio, ImageField, TextField } from "~components";
import { ANNOUNCEMENTS_TABLE, AnnouncementField } from "~services";

import { AttachmentPicker } from "../AttachmentPicker";
import { EXTRAS_CARD_COPY } from "./ExtrasCard.constants";
import type { ExtrasCardProps } from "./ExtrasCard.types";

export const ExtrasCard = (props: ExtrasCardProps) => {
  const { announcement } = props;
  const { id, imageMediaId, linkUrl, documentId } = announcement;

  return (
    <Card title={EXTRAS_CARD_COPY.title}>
      <div className="flex flex-col gap-4">
        <ImageField
          label={EXTRAS_CARD_COPY.imageLabel}
          tableName={ANNOUNCEMENTS_TABLE}
          rowId={id}
          field={AnnouncementField.ImageMediaId}
          effectiveValue={imageMediaId}
          aspectRatio={ImageAspectRatio.Wide}
        />
        <TextField
          label={EXTRAS_CARD_COPY.linkLabel}
          tableName={ANNOUNCEMENTS_TABLE}
          rowId={id}
          field={AnnouncementField.LinkUrl}
          effectiveValue={linkUrl}
          placeholder={EXTRAS_CARD_COPY.linkPlaceholder}
        />
        <AttachmentPicker announcementId={id} documentId={documentId} />
      </div>
    </Card>
  );
};
