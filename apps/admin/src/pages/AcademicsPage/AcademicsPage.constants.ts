import { SectionKey } from "@edumarketing/domain";
import { BookOpen, Clock, GraduationCap, Network, Trophy, Users } from "lucide-react";
import type { TimetableSlot } from "@edumarketing/domain";

import { AcademicsSection } from "~constants";
import { TimetableSlotField } from "~services";
import type { RepeaterColumn, RepeaterCopy } from "~components";

import type { AcademicsSectionItem } from "./AcademicsPage.types";

export const ACADEMICS_PAGE_COPY = {
  title: "Academics",
  loading: "Loading academics",
  menuLabel: "Academics sections",
};

export const ACADEMICS_MENU_ICON_SIZE = 18;
export const PATH_SEPARATOR = "/";

// The order of the section menu. People keeps its own permission; the rest need Academics.
export const ACADEMICS_SECTIONS: AcademicsSectionItem[] = [
  { section: AcademicsSection.Divisions, label: "Divisions", icon: Network, sectionKey: SectionKey.Academics },
  { section: AcademicsSection.Grades, label: "Grades", icon: GraduationCap, sectionKey: SectionKey.Academics },
  { section: AcademicsSection.Courses, label: "Courses", icon: BookOpen, sectionKey: SectionKey.Academics },
  { section: AcademicsSection.Achievements, label: "Achievements", icon: Trophy, sectionKey: SectionKey.Academics },
  { section: AcademicsSection.People, label: "People", icon: Users, sectionKey: SectionKey.People },
  { section: AcademicsSection.SchoolDay, label: "School day", icon: Clock, sectionKey: SectionKey.Academics },
];

export const TIMETABLE_COPY_TEXT = {
  title: "School day",
  description:
    "Monday to Friday. Each schedule is its own list, for example elementary and high school. Times show exactly as typed, for example 7:45 am.",
  addSchedule: "Add schedule",
  scheduleHeadingLabel: "Schedule name",
  scheduleHeadingPlaceholder: "Elementary",
  removeSchedule: (heading: string) => "Remove the " + heading + " schedule",
  unnamedSchedule: "this",
  scheduleRemoved: "Schedule removed.",
  emptyTitle: "No schedules yet",
  emptyHint: "Add the first schedule, such as Elementary or High school.",
  dialogTitle: (heading: string) => "Remove the ‘" + heading + "’ schedule?",
  dialogBody: (count: number) =>
    count + (count === 1 ? " time is" : " times are") + " listed in this schedule. They leave the website when you publish. You can undo until then.",
  dialogCancel: "Cancel",
  dialogConfirm: "Remove schedule",
  iconSize: 16,
  toastSeconds: 6,
  toastKey: "timetable-schedule-removed",
};

export const getTimetableCopy = (heading: string): RepeaterCopy => ({
  itemLabel: "time",
  addLabel: "Add a time to " + (heading || "this schedule"),
  emptyTitle: "No times yet",
  emptyHint: "Add the first time of this school day. Use the plus above.",
  removed: "Time removed.",
  longList: "Long lists are harder for parents to read.",
});

// Width classes for a field inside a row: fixed, or grows.
const FIELD_TIME = "w-44 shrink-0";
const FIELD_ACTIVITY = "min-w-40 flex-1 basis-40";

export const TIMETABLE_COLUMNS: RepeaterColumn<TimetableSlot>[] = [
  {
    field: TimetableSlotField.TimeText,
    label: "Time",
    placeholder: "7:45 am",
    className: FIELD_TIME,
    getValue: (row) => row.timeText,
  },
  {
    field: TimetableSlotField.Activity,
    label: "Activity",
    placeholder: "What happens",
    className: FIELD_ACTIVITY,
    getValue: (row) => row.activity,
  },
];
