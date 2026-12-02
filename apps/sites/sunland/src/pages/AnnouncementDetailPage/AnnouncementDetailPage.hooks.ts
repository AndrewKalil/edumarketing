import { useCallback } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLoaderData, useParams } from "react-router-dom";

import { useNow } from "~hooks";
import { ANNOUNCEMENT_QUERY_KEYS, getAnnouncementBySlug } from "~services";
import { createPageLoader } from "~utils";
import type { Announcement } from "~services";
import type { PageData } from "~utils";

import { SLUG_PARAM } from "./AnnouncementDetailPage.constants";
import { getAnnouncementState } from "./AnnouncementDetailPage.utils";
import type { AnnouncementLoaderArgs } from "./AnnouncementDetailPage.types";

// Only the build waits for the data. In the browser the page opens at once and shows a skeleton.
export const loadAnnouncementDetail = async (args: AnnouncementLoaderArgs) =>
  typeof window === "undefined"
    ? createPageLoader(() => getAnnouncementBySlug(args.params[SLUG_PARAM] ?? ""))()
    : null;

export const useAnnouncement = () => {
  const slug = useParams()[SLUG_PARAM] ?? "";
  const now = useNow();
  const loaded = useLoaderData<PageData<Announcement | null> | null>() as PageData<Announcement | null> | null;
  const { data, isError, refetch } = useQuery({
    queryKey: ANNOUNCEMENT_QUERY_KEYS.bySlug(slug),
    queryFn: () => getAnnouncementBySlug(slug),
    initialData: loaded?.data,
    initialDataUpdatedAt: 0,
  });

  const onRetryHandler = useCallback(() => void refetch(), [refetch]);
  const state = getAnnouncementState({ announcement: data, isError }, { now });

  return { announcement: data, state, onRetryHandler };
};
