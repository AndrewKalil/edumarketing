import { getRememberedSchoolKey } from "./rememberedSchool.utils";

// Per-user convenience only: storage may be blocked or cleared, so every access is guarded.
export const getRememberedSchool = (userId: string): string | null => {
  try {
    return localStorage.getItem(getRememberedSchoolKey(userId));
  } catch {
    return null;
  }
};

export const saveRememberedSchool = (userId: string, schoolSlug: string): void => {
  try {
    localStorage.setItem(getRememberedSchoolKey(userId), schoolSlug);
  } catch {
    // Storage unavailable: the choice is simply not remembered.
  }
};
