import { Download } from "lucide-react";

import styles from "./DownloadLink.module.scss";
import type { DownloadLinkProps } from "./DownloadLink.types";

export const DownloadLink = (props: DownloadLinkProps) => {
  const { href, label } = props;

  return (
    <a className={styles.link} href={href} rel="noopener" target="_blank">
      <Download aria-hidden="true" className={styles.icon} />
      {label}
    </a>
  );
};
