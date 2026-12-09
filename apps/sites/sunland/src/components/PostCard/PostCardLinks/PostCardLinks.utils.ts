import { ANNOUNCEMENT_DETAIL_COPY } from "~constants/copy/announcements";
import { formatFileSize } from "~utils";

// "Download the attachment (PDF, 240 KB)"
export const getAttachmentLabel = (sizeBytes: number | null): string => {
  const { attachment, attachmentType } = ANNOUNCEMENT_DETAIL_COPY;
  const details = sizeBytes ? `${attachmentType}, ${formatFileSize(sizeBytes)}` : attachmentType;
  return `${attachment} (${details})`;
};
