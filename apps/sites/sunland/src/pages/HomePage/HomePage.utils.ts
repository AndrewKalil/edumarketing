import { getHeroAnnouncements, getWelcomeAnnouncement, isEventPast, pickMosaicPhotos } from "@edumarketing/domain";
import type { EventContext } from "@edumarketing/domain";

import { getAnnouncements, getGalleryPhotos, getPeople, getUpcomingEvents } from "~services";
import { getStudentLeaders } from "~utils";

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
  const announcements = data?.announcements ?? [];
  return {
    heroAnnouncements: getHeroAnnouncements(announcements, context),
    events: (data?.events ?? []).filter((event) => !isEventPast(event, context)),
    mosaicPhotos: pickMosaicPhotos(data?.photos ?? []),
    students: getStudentLeaders(data?.people ?? []),
    welcome: getWelcomeAnnouncement(announcements, context),
  };
};
