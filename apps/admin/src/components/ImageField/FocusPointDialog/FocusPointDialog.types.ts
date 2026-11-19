export interface FocalPoint {
  x: number;
  y: number;
}

export interface FocusPointDialogProps {
  isOpen: boolean;
  imageUrl: string;
  focalPoint: string | null;
  onConfirm: (focalPoint: string) => void;
  onCancel: () => void;
}

export interface UseFocusPointDialogOptions {
  focalPoint: string | null;
  isOpen: boolean;
  onConfirm: (focalPoint: string) => void;
}
