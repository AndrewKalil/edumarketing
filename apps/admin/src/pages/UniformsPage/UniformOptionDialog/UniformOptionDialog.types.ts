import type { UniformOption } from "~services";

export interface UniformOptionDialogProps {
  // The option being edited, or null while the dialog is closed.
  option: UniformOption | null;
  onClose: () => void;
}
