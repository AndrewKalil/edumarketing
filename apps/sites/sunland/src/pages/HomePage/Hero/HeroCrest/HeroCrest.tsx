import { useSchool } from "~providers";
import { getImageUrl } from "~services";

import styles from "./HeroCrest.module.scss";

// The crest as a faint watermark, above the background photo and below the text.
export const HeroCrest = () => {
  const { crestPath } = useSchool();

  if (!crestPath) return null;

  return <img alt="" aria-hidden="true" className={styles.crest} src={getImageUrl(crestPath)} />;
};
