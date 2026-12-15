import { PhotoOrderCard } from "../PhotoOrderCard";
import type { GetPhotoCardOptions } from "./PhotoOrderDialog.types";

export const getPhotoCard = (options: GetPhotoCardOptions) => {
  const { item, index, lastIndex, onMove } = options;
  return <PhotoOrderCard file={item.file} id={item.id} isFirst={index === 0} isLast={index === lastIndex} onMove={onMove} />;
};
