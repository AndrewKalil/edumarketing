import { useSchool } from "~providers";
import { getImageUrl } from "~services";

import styles from "./CrestFallback.module.scss";

export const CrestFallback = () => {
  const { crestPath } = useSchool();

  return (
    <div className={styles.block}>
      {crestPath && <img alt="" className={styles.crest} src={getImageUrl(crestPath)} />}
    </div>
  );
};
