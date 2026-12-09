import type { BulkUploadItem } from "../GalleryPage.types";

export interface BulkUploadProgressProps {
  items: BulkUploadItem[];
  onRetry: (itemId: string) => void;
  onClear: () => void;
}
