import styles from "./Photo.module.scss";
import { PhotoRatio } from "./Photo.types";

export const PHOTO_RATIO_CLASSES: Record<PhotoRatio, string> = {
  [PhotoRatio.Hero]: styles.hero,
  [PhotoRatio.Wide]: styles.wide,
  [PhotoRatio.Portrait]: styles.portrait,
  [PhotoRatio.Square]: styles.square,
  [PhotoRatio.Uniform]: styles.uniform,
  [PhotoRatio.Fill]: styles.fill,
};
