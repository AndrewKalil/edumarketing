import type { MovePhotoOptions } from "../PhotoOrderCard/PhotoOrderCard.types";

export interface PhotoOrderDialogProps {
  // The PDF the photos are added to, shown as a fixed first row; null when there is none.
  pdfName: string | null;
  // In the order they were selected.
  photos: File[];
  // The photos in the chosen order.
  onConfirm: (photos: File[]) => void;
  onCancel: () => void;
}

export interface PhotoOrderItem {
  id: string;
  file: File;
}

export interface GetPhotoCardOptions {
  item: PhotoOrderItem;
  index: number;
  lastIndex: number;
  onMove: (options: MovePhotoOptions) => void;
}

export interface UsePhotoOrderOptions {
  photos: File[];
  hasPdf: boolean;
  onConfirm: (photos: File[]) => void;
}
