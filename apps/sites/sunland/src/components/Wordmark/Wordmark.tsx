import cn from "classnames";
import { Link } from "react-router-dom";

import { AppRoute } from "~constants";
import { useSchool } from "~providers";
import { getImageUrl } from "~services";

import styles from "./Wordmark.module.scss";
import type { WordmarkProps } from "./Wordmark.types";

// The crest is decorative: the wordmark text names the link.
export const Wordmark = (props: WordmarkProps) => {
  const { isInverted = false } = props;
  const { name, wordmarkLine1, wordmarkLine2, crestPath } = useSchool();

  return (
    <Link className={cn(styles.brand, isInverted && styles.inverted)} to={AppRoute.Home}>
      {crestPath && <img alt="" className={styles.crest} src={getImageUrl(crestPath)} />}
      <span className={styles.text}>
        <b className={styles.lineOne}>{wordmarkLine1 ?? name}</b>
        {wordmarkLine2 && <span className={styles.lineTwo}>{wordmarkLine2}</span>}
      </span>
    </Link>
  );
};
