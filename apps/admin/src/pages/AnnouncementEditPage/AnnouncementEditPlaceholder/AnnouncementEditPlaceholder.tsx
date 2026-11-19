import { Empty, Spin } from "antd";
import { Link } from "react-router-dom";

import { SchoolRoutePath } from "~constants";

import { ANNOUNCEMENT_EDIT_PAGE_COPY } from "../AnnouncementEditPage.constants";
import type { AnnouncementEditPlaceholderProps } from "./AnnouncementEditPlaceholder.types";

// Shown while the announcement loads, or when the address points at one that does not exist.
export const AnnouncementEditPlaceholder = (props: AnnouncementEditPlaceholderProps) => {
  const { isLoading } = props;

  return (
    <>
      {isLoading && <Spin aria-label={ANNOUNCEMENT_EDIT_PAGE_COPY.loading} />}
      {!isLoading && (
        <Empty description={ANNOUNCEMENT_EDIT_PAGE_COPY.notFound}>
          <Link to={`../${SchoolRoutePath.Announcements}`}>{ANNOUNCEMENT_EDIT_PAGE_COPY.backToList}</Link>
        </Empty>
      )}
    </>
  );
};
