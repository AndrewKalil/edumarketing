import { SectionKey } from "@edumarketing/domain";
import { BookOpen, Clock, Heart } from "lucide-react";
import type { HistoryItem, Principle, Reason } from "@edumarketing/domain";

import { AboutSection } from "~constants";
import { HistoryItemField, PrincipleField, ReasonField } from "~services";
import type { RepeaterColumn, RepeaterCopy, SectionItem } from "~components";

export const ABOUT_LONG_LIST_WARNING = "Long lists are harder for parents to read.";

// Width classes for a field inside a row.
const FIELD_FULL = "basis-full";
// 110 px, semibold tabular numerals so the years line up like a timeline.
const FIELD_YEAR = "w-28 shrink-0 [&_input]:font-semibold [&_input]:tabular-nums";

// The old ?tab= values, kept so links made before the section menu still land.
export enum AboutTab {
  Reasons = "reasons",
  History = "history",
  Principles = "principles",
}

export const ABOUT_TAB_PARAM = "tab";

export const ABOUT_PAGE_COPY = {
  title: "About",
  loading: "Loading about",
  menuLabel: "About sections",
  description:
    "Drag to change the order each list appears in on the website. Everything saves to your draft as you type. Text shows exactly as typed.",
  reasonsTitle: "Why families choose Sunland",
  reasonsDescription: "One short reason per row: a title and a sentence or two.",
  historyTitle: "Our history",
  historyDescription: "The year is free text, so [Year] works until it is confirmed.",
  principlesTitle: "Principles",
  principlesDescription: "What the school stands for. Shown side by side on the website.",
  principlesNote: "Text can use bold, italic, links and lists.",
  itemCount: (count: number) => `${count} ${count === 1 ? "item" : "items"}`,
  unconfirmedCount: (count: number) => `${count} need confirming`,
  stripPlaceholder: "Text in [square brackets] shows as a placeholder on the website.",
};

// The order of the section menu. All three need About.
export const ABOUT_SECTIONS: SectionItem[] = [
  { section: AboutSection.WhyUs, label: "Why us?", icon: Heart, sectionKey: SectionKey.About },
  { section: AboutSection.History, label: "History", icon: Clock, sectionKey: SectionKey.About },
  { section: AboutSection.Principles, label: "Principles", icon: BookOpen, sectionKey: SectionKey.About },
];

export const REASONS_COPY: RepeaterCopy = {
  itemLabel: "reason",
  addLabel: "Add a reason",
  emptyTitle: "No reasons yet",
  emptyHint: "Add the first reason families choose Sunland.",
  removed: "Reason removed.",
  longList: ABOUT_LONG_LIST_WARNING,
};

export const HISTORY_COPY: RepeaterCopy = {
  itemLabel: "moment",
  addLabel: "Add a moment",
  emptyTitle: "No history yet",
  emptyHint: "Add the first moment, such as the year the school opened.",
  removed: "Moment removed.",
  longList: ABOUT_LONG_LIST_WARNING,
};

export const PRINCIPLES_COPY: RepeaterCopy = {
  itemLabel: "principle",
  addLabel: "Add a principle",
  emptyTitle: "No principles yet",
  emptyHint: "Add the first principle the school stands for.",
  removed: "Principle removed.",
  longList: ABOUT_LONG_LIST_WARNING,
};

export const REASON_COLUMNS: RepeaterColumn<Reason>[] = [
  {
    field: ReasonField.Title,
    label: "Title",
    placeholder: "Faith at the centre",
    className: FIELD_FULL,
    getValue: (row) => row.title,
  },
  {
    field: ReasonField.BodyMd,
    label: "Text",
    placeholder: "One or two sentences.",
    className: FIELD_FULL,
    isMarkdown: true,
    canFillFromDetails: true,
    getValue: (row) => row.bodyMd,
  },
];

export const HISTORY_COLUMNS: RepeaterColumn<HistoryItem>[] = [
  {
    field: HistoryItemField.YearLabel,
    label: "Year",
    placeholder: "[Year]",
    className: FIELD_YEAR,
    getValue: (row) => row.yearLabel,
  },
  {
    field: HistoryItemField.BodyMd,
    label: "What happened",
    placeholder: "What happened that year.",
    className: FIELD_FULL,
    isMarkdown: true,
    canFillFromDetails: true,
    getValue: (row) => row.bodyMd,
  },
];

export const PRINCIPLE_COLUMNS: RepeaterColumn<Principle>[] = [
  {
    field: PrincipleField.Title,
    label: "Title",
    placeholder: "Discipline",
    className: FIELD_FULL,
    getValue: (row) => row.title,
  },
  {
    field: PrincipleField.BodyMd,
    label: "Text",
    placeholder: "One or two sentences.",
    className: FIELD_FULL,
    isMarkdown: true,
    canFillFromDetails: true,
    getValue: (row) => row.bodyMd,
  },
];
