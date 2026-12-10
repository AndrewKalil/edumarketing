import { getDivisionDescendantIds, getGradeRangeLabel, getPersonDisplayName } from "@edumarketing/domain";
import type { DivisionNode } from "@edumarketing/domain";

import { AcademicsSearchParam, AppRoute } from "~constants";
import { DIVISION_COPY } from "~constants/copy/academics";
import {
  getCourseCategories,
  getCourses,
  getDivisions,
  getGrades,
  getImageSrcSet,
  getImageUrl,
  getSchedules,
  getSlots,
} from "~services";
import { Band, getDivisionAnchors, getTopDivisions, getVisibleGrades } from "~utils";
import type { PublicDivision, PublicGrade } from "~services";

import type {
  AcademicsData,
  AcademicsSection,
  AcademicsView,
  DayTimetable,
  GradeColumn,
  SectionSourceParams,
  SubjectArea,
} from "./AcademicsPage.types";
import type { DivisionPhoto } from "./DivisionSection/DivisionSection.types";

export const getAcademicsPageData = async (): Promise<AcademicsData> => {
  const [divisions, grades, categories, courses, schedules, slots] = await Promise.all([
    getDivisions(),
    getGrades(),
    getCourseCategories(),
    getCourses(),
    getSchedules(),
    getSlots(),
  ]);
  return { divisions, grades, categories, courses, schedules, slots };
};

const bySortOrder = (first: { sortOrder: number }, second: { sortOrder: number }): number =>
  first.sortOrder - second.sortOrder;

// A schedule with no times yet is left out.
const getTimetables = (data: AcademicsData | undefined): DayTimetable[] =>
  [...(data?.schedules ?? [])]
    .sort(bySortOrder)
    .map((schedule) => ({
      ...schedule,
      slots: (data?.slots ?? []).filter((slot) => slot.scheduleId === schedule.id).sort(bySortOrder),
    }))
    .filter((timetable) => timetable.slots.length > 0);

// "Led by Senior master Mrs. A. Name.", or null when the division has no visible leader.
const getLeaderLine = (division: PublicDivision): string | null => {
  if (!division.leaderFullName) return null;
  const name = getPersonDisplayName({ honorific: division.leaderHonorific, fullName: division.leaderFullName });
  return DIVISION_COPY.ledBy([division.leaderTitle?.trim(), name].filter(Boolean).join(" "));
};

const getSubtreeGrades = (params: SectionSourceParams, divisionId: string): PublicGrade[] => {
  const ids = getDivisionDescendantIds(params.divisions, divisionId);
  return params.grades.filter((grade) => ids.has(grade.divisionId));
};

// A division with subdivisions shows them side by side; its own grades, if any, come first.
const getColumns = (params: SectionSourceParams, node: DivisionNode<PublicDivision>): GradeColumn[] => {
  const { division, children } = node;
  if (children.length === 0) {
    return [{ id: division.id, name: null, leaderLine: null, grades: getSubtreeGrades(params, division.id) }];
  }
  const ownGrades = params.grades.filter((grade) => grade.divisionId === division.id);
  const ownColumn: GradeColumn[] =
    ownGrades.length > 0 ? [{ id: division.id, name: null, leaderLine: null, grades: ownGrades }] : [];
  return [
    ...ownColumn,
    ...children.map((child) => ({
      id: child.division.id,
      name: child.division.name,
      leaderLine: getLeaderLine(child.division),
      grades: getSubtreeGrades(params, child.division.id),
    })),
  ];
};

// Division sections alternate white and tint, starting white under the page head.
const getBand = (index: number): Band => (index % 2 === 0 ? Band.White : Band.Tint);

const getSections = (params: SectionSourceParams): AcademicsSection[] => {
  const topDivisions = getTopDivisions(params.divisions);
  const anchors = getDivisionAnchors(topDivisions);
  return topDivisions.map((node, index) => {
    const range = getGradeRangeLabel(getSubtreeGrades(params, node.division.id), params.grades);
    return {
      anchor: anchors[node.division.id],
      division: node.division,
      subline: [range && `${range}.`, getLeaderLine(node.division)].filter(Boolean).join(" "),
      columns: getColumns(params, node),
      band: getBand(index),
    };
  });
};

// Categories in the admin's order, each with its visible courses; one without any is left out.
const getSubjectAreas = (data: AcademicsData | undefined): SubjectArea[] =>
  [...(data?.categories ?? [])]
    .sort(bySortOrder)
    .map((category) => ({
      category,
      courseCount: (data?.courses ?? []).filter((course) => course.categoryId === category.id).length,
      to: { pathname: AppRoute.Courses, search: `?${AcademicsSearchParam.Subject}=${category.id}` },
    }))
    .filter((subjectArea) => subjectArea.courseCount > 0);

export const getAcademicsView = (data: AcademicsData | undefined): AcademicsView => {
  const divisions = data?.divisions ?? [];
  const grades = getVisibleGrades({ divisions, grades: data?.grades ?? [] });
  const sections = getSections({ divisions, grades });
  return {
    sections,
    subjectAreas: getSubjectAreas(data),
    subjectAreasBand: getBand(sections.length),
    timetables: getTimetables(data),
  };
};

// The division's own photo, or none: nothing stands in for a missing one.
export const getDivisionPhoto = (division: PublicDivision): DivisionPhoto | undefined => {
  const { divisionImagePath, divisionImageAlt, divisionImagePosition } = division;
  if (!divisionImagePath) return undefined;
  return {
    src: getImageUrl(divisionImagePath),
    srcSet: getImageSrcSet(divisionImagePath),
    alt: divisionImageAlt ?? "",
    position: divisionImagePosition,
  };
};
