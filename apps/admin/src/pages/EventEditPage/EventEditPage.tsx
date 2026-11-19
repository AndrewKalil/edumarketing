import { EditPage, EventStatusBadge } from "~components";
import { useSetPageTitle } from "~hooks";

import { DateTimeCard } from "./DateTimeCard";
import { EventActions } from "./EventActions";
import { EventCard } from "./EventCard";
import { EVENT_EDIT_PAGE_COPY } from "./EventEditPage.constants";
import { useEventEditPage } from "./EventEditPage.hooks";
import { EventEditPlaceholder } from "./EventEditPlaceholder";
import { PhotoCard } from "./PhotoCard";
import { VisibilityCard } from "./VisibilityCard";

// Autosaved edit screen: no Save or Publish buttons. Changes go to my draft and are published from the review screen.
export const EventEditPage = () => {
  const { entry, isLoading, timezone, now, visibilitySentence } = useEventEditPage();
  useSetPageTitle(entry?.event.title || EVENT_EDIT_PAGE_COPY.newTitle);

  if (isLoading || entry === null) return <EventEditPlaceholder isLoading={isLoading} />;

  const { event, status, isNew } = entry;

  return (
    <EditPage
      title={event.title || EVENT_EDIT_PAGE_COPY.newTitle}
      statusBadge={<EventStatusBadge status={status} />}
      visibilityText={visibilitySentence}
      actions={<EventActions event={event} isNew={isNew} />}
    >
      <EventCard event={event} />
      <DateTimeCard event={event} isNew={isNew} timezone={timezone} now={now} />
      <VisibilityCard event={event} />
      <PhotoCard event={event} />
    </EditPage>
  );
};
