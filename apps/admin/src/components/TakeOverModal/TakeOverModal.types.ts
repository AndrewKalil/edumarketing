export interface TakeOverModalProps {
  isOpen: boolean;
  holderName: string | null;
  isPending: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}
