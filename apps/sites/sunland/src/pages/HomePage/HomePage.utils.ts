import { isAnnouncementVisible, isEventPast, pickMosaicPhotos } from "@edumarketing/domain";
import type { EventContext } from "@edumarketing/domain";

import { WELCOME_COPY } from "~constants/copy/home";
import { getAnnouncements, getGalleryPhotos, getPeople, getUpcomingEvents } from "~services";
import { getPrincipal, getStudentLeaders } from "~utils";

import { UPCOMING_EVENTS_LIMIT } from "./HomePage.constants";
import type { HomeData, HomeView } from "./HomePage.types";

export const getHomeData = async (): Promise<HomeData> => {
  const [announcements, events, people, photos] = await Promise.all([
    getAnnouncements(),
    getUpcomingEvents(UPCOMING_EVENTS_LIMIT),
    getPeople(),
    getGalleryPhotos(),
  ]);
  return { announcements, events, people, photos };
};

// Time-based states are worked out again here: built pages can be hours old.
export const getHomeView = (data: HomeData | undefined, context: EventContext): HomeView => {
  const announcements = (data?.announcements ?? []).filter((item) => isAnnouncementVisible(item, context));
  const principal = getPrincipal(data?.people ?? []);
  return {
    announcements,
    pinned: announcements.find((item) => item.isPinned) ?? null,
    events: (data?.events ?? []).filter((event) => !isEventPast(event, context)),
    mosaicPhotos: pickMosaicPhotos(data?.photos ?? []),
    students: getStudentLeaders(data?.people ?? []),
    principal: principal?.fullName.trim() === WELCOME_COPY.writtenFor ? principal : null,
  };
};
