import {
  GRADE_NUMBER_PATTERN,
  KINDERGARTEN_PATTERN,
  KINDERGARTEN_RANK,
  PRE_SCHOOL_PATTERN,
  PRE_SCHOOL_RANK,
  UNKNOWN_GRADE_RANK,
} from "./sortByGrade.constants";

export const getGradeRank = (grade: string | null): number => {
  const text = grade?.trim() ?? "";
  if (PRE_SCHOOL_PATTERN.test(text)) return PRE_SCHOOL_RANK;
  if (KINDERGARTEN_PATTERN.test(text)) return KINDERGARTEN_RANK;
  const number = text.match(GRADE_NUMBER_PATTERN)?.[0];
  return number ? Number(number) : UNKNOWN_GRADE_RANK;
};
