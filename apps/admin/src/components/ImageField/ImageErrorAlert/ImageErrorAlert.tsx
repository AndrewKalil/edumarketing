import { Alert, Button } from "antd";

import { IMAGE_ERROR_COPY, IMAGE_FIELD_COPY, RETRYABLE_ERROR_CODES } from "../ImageField.constants";
import type { ImageErrorAlertProps } from "./ImageErrorAlert.types";

export const ImageErrorAlert = (props: ImageErrorAlertProps) => {
  const { errorCode, onRetry } = props;
  const isRetryable = RETRYABLE_ERROR_CODES.includes(errorCode);

  return (
    <div className="flex flex-col items-start gap-2">
      <Alert className="w-full" type="error" showIcon title={IMAGE_ERROR_COPY[errorCode]} />
      {isRetryable && (
        <Button size="small" onClick={onRetry}>
          {IMAGE_FIELD_COPY.retry}
        </Button>
      )}
    </div>
  );
};
