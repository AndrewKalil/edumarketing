import { REMEMBERED_SCHOOL_STORAGE_KEY } from "~constants";

export const getRememberedSchoolKey = (userId: string): string =>
  `${REMEMBERED_SCHOOL_STORAGE_KEY}:${userId}`;
