import cn from "classnames";
import { Link } from "react-router-dom";

import { AppRoute } from "~constants";
import { ERROR_BLOCK_COPY } from "~constants/copy/common";
import ui from "~styles/ui.module.scss";

import styles from "./ErrorBlock.module.scss";
import type { ErrorBlockProps } from "./ErrorBlock.types";

export const ErrorBlock = (props: ErrorBlockProps) => {
  const { onRetry } = props;

  return (
    <div className={styles.block} role="alert">
      <p className={styles.title}>{ERROR_BLOCK_COPY.title}</p>
      <p>{ERROR_BLOCK_COPY.text}</p>
      <div className={cn(ui.buttons, styles.actions)}>
        <button className={cn(ui.button, ui.buttonFill)} onClick={onRetry} type="button">
          {ERROR_BLOCK_COPY.retry}
        </button>
        <Link className={ui.more} to={AppRoute.Home}>
          {ERROR_BLOCK_COPY.home}
        </Link>
      </div>
    </div>
  );
};
