import type { PhotoCaptionProps } from "./PhotoCaption.types";

// The photo's title in bold, then its caption. Nothing at all when it has neither.
export const PhotoCaption = (props: PhotoCaptionProps) => {
  const { title, caption } = props;
  if (!title && !caption) return null;

  return (
    <>
      {title && <b>{title}</b>} {caption}
    </>
  );
};
