import { ImageUploadErrorCode } from "~hooks";

export const IMAGE_FIELD_COPY = {
  dropzoneTitle: "Add a photo",
  dropzoneHint: "JPG, PNG or WebP. We resize it for you.",
  replace: "Replace",
  logoDropzoneTitle: "Add the logo",
  tileAdd: "Add photo",
  tileChange: "Change photo",
  remove: "Remove",
  retry: "Try again",
  processing: "Preparing your photo...",
};

export const IMAGE_ACCEPT_ATTRIBUTE = "image/jpeg,image/png,image/webp";

export const IMAGE_ERROR_COPY: Record<ImageUploadErrorCode, string> = {
  [ImageUploadErrorCode.WrongType]: "That file is not a photo. Choose a JPG, PNG or WebP image.",
  [ImageUploadErrorCode.HeicUnsupported]:
    "This iPhone photo format can't be read here. Send it as JPG, or choose Most Compatible in the iPhone camera settings.",
  [ImageUploadErrorCode.StorageFull]: "Your school's photo and file storage is full. Remove files you no longer need, then try again.",
  [ImageUploadErrorCode.UploadFailed]: "The photo could not be uploaded.",
  [ImageUploadErrorCode.SaveFailed]: "The photo description could not be saved.",
};

export const RETRYABLE_ERROR_CODES = [ImageUploadErrorCode.UploadFailed];
