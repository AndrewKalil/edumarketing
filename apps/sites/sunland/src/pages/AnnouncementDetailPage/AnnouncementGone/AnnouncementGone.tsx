import { Link } from "react-router-dom";

import { PageHead, Section } from "~components";
import { AppRoute } from "~constants";
import { ANNOUNCEMENTS_COPY, ANNOUNCEMENT_DETAIL_COPY } from "~constants/copy/announcements";
import ui from "~styles/ui.module.scss";

export const AnnouncementGone = () => (
  <>
    <PageHead
      lede={ANNOUNCEMENT_DETAIL_COPY.goneText}
      parents={[{ label: ANNOUNCEMENTS_COPY.title, to: AppRoute.Announcements }]}
      title={ANNOUNCEMENT_DETAIL_COPY.goneTitle}
    />
    <Section isAfterHead>
      <Link className={ui.more} to={AppRoute.Announcements}>
        {ANNOUNCEMENT_DETAIL_COPY.goneLink}
      </Link>
    </Section>
  </>
);
