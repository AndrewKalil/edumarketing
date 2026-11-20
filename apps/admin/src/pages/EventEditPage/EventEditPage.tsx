import { createElement, useMemo } from "react";

import { EditPage, EventStatusBadge } from "~components";
import { useSetPageTitle } from "~hooks";

import { DateTimeCard } from "./DateTimeCard";
import { DocumentCard } from "./DocumentCard";
import { EventActions } from "./EventActions";
import { EventCard } from "./EventCard";
import { EVENT_EDIT_PAGE_COPY } from "./EventEditPage.constants";
import { useEventEditPage } from "./EventEditPage.hooks";
import { EventEditPlaceholder } from "./EventEditPlaceholder";
import { LinkCard } from "./LinkCard";
import { PhotoCard } from "./PhotoCard";
import { VisibilityCard } from "./VisibilityCard";

// Autosaved edit screen: no Save or Publish buttons. Changes go to my draft and are published from the review screen.
export const EventEditPage = () => {
  const { entry, isLoading, timezone, now, visibilitySentence } = useEventEditPage();
  useSetPageTitle(entry?.event.title || EVENT_EDIT_PAGE_COPY.newTitle);

  // Hoisted before early return so hook order is stable. entry ref is stable across PageTitleContext
  // re-renders (query hasn't changed), so these memos break the useSetTitleBadge/useSetPageTitle loop.
  // createElement avoids kalortech/no-jsx-outside-return (not JSX syntax).
  const statusBadge = useMemo(
    () => (entry != null ? createElement(EventStatusBadge, { status: entry.status }) : null),
    [entry],
  );
  const actionsNode = useMemo(
    () =>
      entry != null ? createElement(EventActions, { event: entry.event, isNew: entry.isNew }) : null,
    [entry],
  );

  if (isLoading || entry === null) return <EventEditPlaceholder isLoading={isLoading} />;

  const { event, isNew } = entry;

  return (
    <EditPage
      title={event.title || EVENT_EDIT_PAGE_COPY.newTitle}
      statusBadge={statusBadge}
      visibilityText={visibilitySentence}
      actions={actionsNode}
    >
      <EventCard event={event} />
      <DateTimeCard event={event} isNew={isNew} timezone={timezone} now={now} />
      <VisibilityCard event={event} />
      <PhotoCard event={event} />
      <LinkCard event={event} />
      <DocumentCard event={event} />
    </EditPage>
  );
};
