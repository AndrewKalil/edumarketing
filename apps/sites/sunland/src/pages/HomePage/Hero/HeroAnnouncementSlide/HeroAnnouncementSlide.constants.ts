import { AnnouncementPostKind } from "@edumarketing/domain";

import styles from "./HeroAnnouncementSlide.module.scss";

export const KIND_CLASSES: Record<AnnouncementPostKind, string> = {
  [AnnouncementPostKind.TextAndPhoto]: styles.textAndPhoto,
  [AnnouncementPostKind.TextOnly]: styles.textOnly,
  [AnnouncementPostKind.PhotoOnly]: styles.photoOnly,
};
