import cn from "classnames";
import { Link, generatePath } from "react-router-dom";

import { AppRoute } from "~constants";
import { NOTICE_COPY } from "~constants/copy/home";
import ui from "~styles/ui.module.scss";

import styles from "./NoticeStrip.module.scss";
import type { NoticeStripProps } from "./NoticeStrip.types";

export const NoticeStrip = (props: NoticeStripProps) => {
  const { announcement } = props;
  const { slug, title } = announcement;

  return (
    <div className={styles.strip}>
      <div className={cn(ui.wrap, styles.row)}>
        <b className={styles.title}>{title}</b>
        <Link className={ui.more} to={generatePath(AppRoute.AnnouncementDetail, { slug })}>
          {NOTICE_COPY.link}
        </Link>
      </div>
    </div>
  );
};
