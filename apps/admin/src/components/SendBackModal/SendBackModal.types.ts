export interface SendBackModalProps {
  isOpen: boolean;
  ownerName: string | null;
  isPending: boolean;
  onConfirm: (note: string) => void;
  onCancel: () => void;
}
