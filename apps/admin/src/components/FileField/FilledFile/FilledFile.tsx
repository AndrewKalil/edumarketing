import { useQuery } from "@tanstack/react-query";
import { Button, Spin, Tooltip } from "antd";
import { FileText, Image } from "lucide-react";

import { MEDIA_QUERY_KEYS, PDF_MIME_TYPE, getMediaById, getMediaPublicUrl } from "~services";
import { formatBytes } from "~utils";

import { FILE_FIELD_COPY } from "../FileField.constants";
import { getFileNameFromPath } from "../FileField.utils";
import type { FilledFileProps } from "./FilledFile.types";

// The saved PDF or photo: name, size, Open in a new tab, Replace and (when allowed) Remove.
export const FilledFile = (props: FilledFileProps) => {
  const { mediaId, isReadOnly, isRemovable, onReplace, onRemove } = props;
  const { data: media = null } = useQuery({
    queryKey: MEDIA_QUERY_KEYS.byId(mediaId),
    queryFn: () => getMediaById(mediaId),
    refetchOnWindowFocus: false,
  });

  if (media === null) return <Spin />;

  return (
    <div className="flex flex-col items-start gap-2">
      <div className="flex items-center gap-2">
        {media.mimeType === PDF_MIME_TYPE ? <FileText aria-hidden="true" /> : <Image aria-hidden="true" />}
        <span className="font-medium">{getFileNameFromPath(media.path)}</span>
        <span className="text-sm">{formatBytes(media.sizeBytes)}</span>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button href={getMediaPublicUrl(media.bucket, media.path)} target="_blank" rel="noopener noreferrer">
          {FILE_FIELD_COPY.open}
        </Button>
        {!isReadOnly && <Button onClick={onReplace}>{FILE_FIELD_COPY.replace}</Button>}
        {!isReadOnly && (
          <Tooltip title={isRemovable ? undefined : FILE_FIELD_COPY.removeDisabled}>
            <Button danger disabled={!isRemovable} onClick={onRemove}>
              {FILE_FIELD_COPY.remove}
            </Button>
          </Tooltip>
        )}
      </div>
      {!isReadOnly && <span className="text-sm">{FILE_FIELD_COPY.replaceHelp}</span>}
    </div>
  );
};
