import { useCallback } from "react";
import { Button } from "antd";

import { GALLERY_UPLOAD_COPY } from "../../GalleryPage.constants";
import type { BulkUploadRetryButtonProps } from "./BulkUploadRetryButton.types";

export const BulkUploadRetryButton = (props: BulkUploadRetryButtonProps) => {
  const { itemId, onRetry } = props;
  const onRetryHandler = useCallback(() => onRetry(itemId), [onRetry, itemId]);

  return (
    <Button size="small" onClick={onRetryHandler}>
      {GALLERY_UPLOAD_COPY.retry}
    </Button>
  );
};
