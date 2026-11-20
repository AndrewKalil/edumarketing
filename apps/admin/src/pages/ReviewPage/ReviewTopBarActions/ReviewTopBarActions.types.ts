export interface ReviewTopBarActionsProps {
  // Admins publish the selection; everyone else submits the draft.
  canPublish: boolean;
  isAllSelected: boolean;
  selectedCount: number;
  // "Publish 3 changes"
  publishLabel: string;
  // Why Publish / Submit are unavailable right now; null when they are available.
  blockedReason: string | null;
  // A check or publish failed: Publish stays off until a check passes.
  hasPublishErrors: boolean;
  isChecking: boolean;
  isPublishing: boolean;
  // Submit, send back or discard is in flight.
  isLifecyclePending: boolean;
  // Undo all is for the owner of an open draft.
  canUndoAll: boolean;
  isWorking: boolean;
  // "Undo 4 changes?"
  undoAllTitle: string;
  onSelectAll: () => void;
  onValidate: () => void;
  onPublish: () => void;
  onUndoAll: () => void;
  onSubmit?: () => void;
  // Reviewer mode only: present means the button is shown.
  onSendBack?: () => void;
  onDiscard?: () => void;
}
