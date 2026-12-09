import cn from "classnames";
import { Link } from "react-router-dom";

import { MOSAIC_COPY } from "~constants/copy/home";
import ui from "~styles/ui.module.scss";

import styles from "../PhotoMosaic.module.scss";

export const MosaicGalleryLink = () => (
  <p className={styles.footer}>
    <Link className={cn(ui.button, ui.buttonLine)} to={MOSAIC_COPY.link.to}>
      {MOSAIC_COPY.link.label}
    </Link>
  </p>
);
