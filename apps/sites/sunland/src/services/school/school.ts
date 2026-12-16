import { DocumentType, MINISTRY_ROLES, splitBookList } from "@edumarketing/domain";
import { executeQuery } from "@kalortech/shared-logic";
import { camelizeKeys } from "humps";

import { SCHOOL_SLUG } from "~constants";
import { supabase } from "~integrations/supabase";
import { getVisibleGrades } from "~utils/topDivisions";

import { getCourseGrades, getCourses, getGrades } from "../academics";
import { getDocuments } from "../documents";
import { getPeople } from "../people";
import { SCHOOL_DIVISION_COLUMNS, SCHOOL_DIVISIONS_VIEW, SCHOOLS_VIEW } from "./school.constants";
import type { School, SchoolDivision, SchoolRow } from "./school.types";

// The theme maps are taken out before camelizing, so their CSS variable keys are not rewritten.
export const getSchool = async (): Promise<School> => {
  const [row, divisions, grades, courses, courseGrades, documents, people] = await Promise.all([
    executeQuery<SchoolRow | null>(
      supabase.from(SCHOOLS_VIEW).select("*").eq("school_slug", SCHOOL_SLUG).maybeSingle(),
      { camelize: false },
    ),
    executeQuery<SchoolDivision[]>(
      supabase.from(SCHOOL_DIVISIONS_VIEW).select(SCHOOL_DIVISION_COLUMNS).eq("school_slug", SCHOOL_SLUG),
    ),
    getGrades(),
    getCourses(),
    getCourseGrades(),
    getDocuments(),
    getPeople(),
  ]);
  if (!row) throw new Error(`No active school with the slug "${SCHOOL_SLUG}" in public_api.schools.`);
  const { theme_tokens: themeTokens, theme_overrides: themeOverrides, ...columns } = row;
  return {
    ...(camelizeKeys(columns) as unknown as School),
    themeTokens: themeTokens ?? {},
    themeOverrides: themeOverrides ?? {},
    divisions,
    hasMinistry: people.some(({ role }) => MINISTRY_ROLES.includes(role)),
    hasHandbooks: documents.some(({ type }) => type === DocumentType.Handbook),
    // Same test as the Resources page: a visible grade with a book list for a visible course.
    hasBookLists: getVisibleGrades({ divisions, grades }).some((grade) =>
      courseGrades.some(
        (row) =>
          row.gradeId === grade.id &&
          courses.some((course) => course.id === row.courseId) &&
          splitBookList(row.bookList).length > 0,
      ),
    ),
  };
};
