import { useParams } from "react-router-dom";

import { useEventOverlay } from "~hooks";

import { EVENT_VISIBILITY_SENTENCES } from "./EventEditPage.constants";

export const useEventEditPage = () => {
  const { eventId = "" } = useParams();
  const { entries, isLoading, timezone, now } = useEventOverlay();
  const entry = entries.find((candidate) => candidate.event.id === eventId) ?? null;
  const visibilitySentence = entry === null ? "" : EVENT_VISIBILITY_SENTENCES[entry.status];

  return { entry, isLoading, timezone, now, visibilitySentence };
};
