export interface SubmitModalProps {
  isOpen: boolean;
  isPending: boolean;
  onConfirm: (note: string) => void;
  onCancel: () => void;
}
