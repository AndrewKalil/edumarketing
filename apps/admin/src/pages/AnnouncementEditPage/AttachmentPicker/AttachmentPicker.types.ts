export interface AttachmentPickerProps {
  announcementId: string;
  // The document the announcement currently points at, from the overlay.
  documentId: string | null;
}

export interface AttachmentOption {
  value: string;
  label: string;
}
