export interface PublishBarProps {
  // "3 of 5 changes selected"
  summary: string;
  publishLabel: string;
  // Admins publish; everyone else submits for approval.
  canPublish: boolean;
  // Why the main actions are disabled right now; null when they are available.
  blockedReason: string | null;
  isChecking: boolean;
  isPublishing: boolean;
  // Submit, send back or discard is in flight.
  isLifecyclePending: boolean;
  onValidate: () => void;
  onPublish: () => void;
  onSubmit?: () => void;
  // Reviewer mode only: present means the button is shown.
  onSendBack?: () => void;
  onDiscard?: () => void;
}
