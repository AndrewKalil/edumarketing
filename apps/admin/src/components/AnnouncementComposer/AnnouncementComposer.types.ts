export interface AnnouncementComposerProps {
  // The announcement to compose or edit; null keeps the dialog closed.
  announcementId: string | null;
  onClose: () => void;
}
