import { useQuery } from "@tanstack/react-query";

import { ImageUploadStatus } from "~hooks";
import { MEDIA_QUERY_KEYS, getMediaById, getMediaPublicUrl } from "~services";

import { useImageDropzone } from "../ImageDropzone/ImageDropzone.hooks";
import { useImageInput } from "../ImageInput/ImageInput.hooks";
import type { ImageTileInputProps } from "./ImageTileInput.types";

// The upload state machine plus the hidden file input the tile opens.
export const useImageTileInput = (props: Pick<ImageTileInputProps, "value" | "onChange">) => {
  const { value, onChange } = props;
  const { upload } = useImageInput({ onChange });
  const { status, pendingImage, onFileSelectedHandler } = upload;
  const { inputRef, onOpenHandler, onInputChangeHandler, onDragOverHandler, onDropHandler } = useImageDropzone({
    onFileSelected: onFileSelectedHandler,
  });

  const { data: media = null } = useQuery({
    queryKey: MEDIA_QUERY_KEYS.byId(value ?? ""),
    queryFn: () => (value === null ? null : getMediaById(value)),
    enabled: value !== null,
    refetchOnWindowFocus: false,
  });

  return {
    upload,
    imageUrl: media === null ? null : getMediaPublicUrl(media.bucket, media.path),
    isProcessing: status === ImageUploadStatus.Processing,
    isAwaitingAlt: status === ImageUploadStatus.AwaitingAlt && pendingImage !== null,
    inputRef,
    onOpenHandler,
    onInputChangeHandler,
    onDragOverHandler,
    onDropHandler,
  };
};
