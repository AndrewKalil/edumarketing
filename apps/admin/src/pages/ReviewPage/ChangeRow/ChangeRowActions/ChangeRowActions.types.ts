export interface ChangeRowActionsProps {
  canUndo: boolean;
  isDisabled: boolean;
  onUndo: () => void;
  onRestore: () => void;
}
