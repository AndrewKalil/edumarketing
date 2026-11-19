import { Empty, Spin } from "antd";
import { Link } from "react-router-dom";

import { SchoolRoutePath } from "~constants";

import { EVENT_EDIT_PAGE_COPY } from "../EventEditPage.constants";
import type { EventEditPlaceholderProps } from "./EventEditPlaceholder.types";

// Shown while the event loads, or when the address points at one that does not exist.
export const EventEditPlaceholder = (props: EventEditPlaceholderProps) => {
  const { isLoading } = props;

  return (
    <>
      {isLoading && <Spin aria-label={EVENT_EDIT_PAGE_COPY.loading} />}
      {!isLoading && (
        <Empty description={EVENT_EDIT_PAGE_COPY.notFound}>
          <Link to={`../${SchoolRoutePath.Events}`}>{EVENT_EDIT_PAGE_COPY.backToList}</Link>
        </Empty>
      )}
    </>
  );
};
