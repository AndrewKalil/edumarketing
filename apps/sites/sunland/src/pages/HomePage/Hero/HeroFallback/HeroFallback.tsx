import { useSchool } from "~providers";
import { getImageUrl } from "~services";

import styles from "./HeroFallback.module.scss";

// Solid brand colour with the crest as a faint watermark.
export const HeroFallback = () => {
  const { crestPath } = useSchool();

  return (
    <div aria-hidden="true" className={styles.block}>
      {crestPath && <img alt="" className={styles.crest} src={getImageUrl(crestPath)} />}
    </div>
  );
};
