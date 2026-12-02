import { Link } from "react-router-dom";

import { ANNOUNCEMENTS_COPY } from "~constants/copy/announcements";
import ui from "~styles/ui.module.scss";

import { PAGE_PARAM } from "../AnnouncementsPage.constants";
import styles from "./Pagination.module.scss";
import type { PaginationProps } from "./Pagination.types";

export const Pagination = (props: PaginationProps) => {
  const { page, pageCount } = props;

  return (
    <nav aria-label={ANNOUNCEMENTS_COPY.pagination} className={styles.nav}>
      {page > 1 && (
        <Link className={ui.more} to={`?${PAGE_PARAM}=${page - 1}`}>
          {ANNOUNCEMENTS_COPY.previous}
        </Link>
      )}
      {page < pageCount && (
        <Link className={ui.more} to={`?${PAGE_PARAM}=${page + 1}`}>
          {ANNOUNCEMENTS_COPY.next}
        </Link>
      )}
    </nav>
  );
};
