import type { EventCategory } from "@edumarketing/domain";

import type { ImageFields } from "~types";

export interface SchoolEvent extends ImageFields {
  id: string;
  title: string;
  startsAt: string;
  endsAt: string | null;
  isAllDay: boolean;
  place: string | null;
  category: EventCategory;
  descriptionMd: string | null;
  linkLabel: string | null;
  linkUrl: string | null;
  documentPath: string | null;
  teamId: string | null;
  teamName: string | null;
  isPast: boolean;
}
