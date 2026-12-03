import { KEY_DATES_COPY } from "~constants/copy/admissions";

export const getKeyDatesHeading = (yearLabel: string | null): string =>
  yearLabel ? `${KEY_DATES_COPY.heading}, ${yearLabel}` : KEY_DATES_COPY.heading;
