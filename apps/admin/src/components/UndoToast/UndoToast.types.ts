export interface UndoToastProps {
  // What was removed, e.g. "Term removed."
  message: string;
  onUndo: () => void;
}
