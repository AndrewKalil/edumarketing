import cn from "classnames";

import { useImageFallback } from "./SmartImage.hooks";
import styles from "./SmartImage.module.scss";
import { ImageLoadState } from "./SmartImage.types";
import type { SmartImageProps } from "./SmartImage.types";

export const SmartImage = (props: SmartImageProps) => {
  const { src, alt, srcSet, sizes, position, className, fallback, isPriority } = props;
  const { imageRef, loadState, onErrorHandler } = useImageFallback(srcSet);
  const isResponsive = loadState === ImageLoadState.Responsive;

  if (loadState === ImageLoadState.Failed) return <>{fallback}</>;

  return (
    <img
      alt={alt}
      className={cn(styles.image, className)}
      loading={isPriority ? "eager" : "lazy"}
      onError={onErrorHandler}
      ref={imageRef}
      sizes={isResponsive ? sizes : undefined}
      src={src}
      srcSet={isResponsive ? srcSet : undefined}
      style={position ? { objectPosition: position } : undefined}
    />
  );
};
