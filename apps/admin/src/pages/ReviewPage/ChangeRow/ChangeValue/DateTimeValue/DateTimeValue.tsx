import { formatShortDate, formatTime } from "@edumarketing/domain";

import { useCurrentSchool } from "~hooks";

import { DATE_TIME_SEPARATOR } from "./DateTimeValue.constants";
import type { ChangeValueProps } from "../ChangeValue.types";

// A moment in the school's time zone, so the review reads like the edit screen: "Mon 5 Oct, 12:00 am".
export const DateTimeValue = (props: ChangeValueProps) => {
  const { value } = props;
  const { school } = useCurrentSchool();
  const timezone = school?.timezone ?? "UTC";

  if (typeof value !== "string") return null;
  return <span>{`${formatShortDate(value, timezone)}${DATE_TIME_SEPARATOR}${formatTime(value, timezone)}`}</span>;
};
