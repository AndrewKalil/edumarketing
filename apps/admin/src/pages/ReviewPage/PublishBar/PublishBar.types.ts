export interface PublishBarProps {
  // "3 of 5 changes selected"
  summary: string;
  publishLabel: string;
  // Admins publish; everyone else submits for approval.
  canPublish: boolean;
  // Why the actions are disabled right now; null when they are available.
  blockedReason: string | null;
  isChecking: boolean;
  isPublishing: boolean;
  onValidate: () => void;
  onPublish: () => void;
  // Wired by the submit-for-approval ticket; the button stays disabled until then.
  onSubmit?: () => void;
}
