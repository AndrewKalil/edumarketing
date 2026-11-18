import { ExternalLink } from "lucide-react";

import { WEB_URL } from "~constants";

import { SIDEBAR_FOOTER_COPY } from "./SidebarFooter.constants";
import styles from "./SidebarFooter.module.scss";
import { UserMenu } from "./UserMenu";

// "View website" points at the shared public-site URL until per-school public URLs exist.
export const SidebarFooter = () => (
  <footer className={styles.footer}>
    <a className={styles.site} href={WEB_URL} target="_blank" rel="noreferrer">
      {SIDEBAR_FOOTER_COPY.viewWebsite}
      <ExternalLink size={14} aria-hidden />
    </a>
    <UserMenu />
  </footer>
);
