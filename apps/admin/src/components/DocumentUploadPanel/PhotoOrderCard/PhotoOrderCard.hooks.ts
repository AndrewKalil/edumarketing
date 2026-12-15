import { useEffect, useState } from "react";

// A local preview of the selected file, released when the card goes away.
export const usePhotoPreview = (file: File): string | null => {
  const [url, setUrl] = useState<string | null>(null);

  useEffect(() => {
    const previewUrl = URL.createObjectURL(file);
    setUrl(previewUrl);
    return () => URL.revokeObjectURL(previewUrl);
  }, [file]);

  return url;
};
