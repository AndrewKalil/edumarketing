import { getSchoolToday, zonedDateToUtc } from "@edumarketing/domain";

export const getMillisecondsToSchoolMidnight = (now: Date, timezone: string): number => {
  const today = getSchoolToday(now, timezone);
  const tomorrow = new Date(Date.UTC(today.year, today.month - 1, today.day + 1));
  const midnight = zonedDateToUtc(
    { year: tomorrow.getUTCFullYear(), month: tomorrow.getUTCMonth() + 1, day: tomorrow.getUTCDate() },
    timezone,
  );
  return midnight.getTime() - now.getTime();
};
