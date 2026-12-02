import { ImageIcon } from "lucide-react";

import styles from "./PhotoPlaceholder.module.scss";

export const PhotoPlaceholder = () => (
  <div aria-label="Photo placeholder" className={styles.placeholder} role="img">
    <ImageIcon aria-hidden="true" size={44} />
    <span>Photo</span>
  </div>
);
