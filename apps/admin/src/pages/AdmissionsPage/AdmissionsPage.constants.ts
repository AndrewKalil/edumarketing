import { SectionKey } from "@edumarketing/domain";
import { Calendar, FileText, Wallet } from "lucide-react";
import type { AdmissionDate, AdmissionStep, Fee, PaymentMethod, RequiredDocument } from "@edumarketing/domain";

import { AdmissionsSection } from "~constants";
import {
  AdmissionDateField,
  AdmissionStepField,
  FeeField,
  PaymentMethodField,
  RequiredDocumentField,
} from "~services";
import type { RepeaterColumn, RepeaterCopy, SectionItem } from "~components";

export const APPLICATION_FORM_ICON_SIZE = 20;
export const APPLICATION_FORM_TOAST_KEY = "application-form-removed";
export const APPLICATION_FORM_TOAST_SECONDS = 6;

export const ADMISSIONS_LONG_LIST_WARNING = "Long lists are harder for parents to read.";

// Width classes for a field inside a row: grows, fixed, or a line of its own.
const FIELD_GROW = "min-w-0 flex-1 basis-40";
const FIELD_NARROW = "w-44 shrink-0";
const FIELD_FULL = "basis-full";

export const ADMISSIONS_PAGE_COPY = {
  title: "Admissions",
  loading: "Loading admissions",
  menuLabel: "Admissions sections",
  description:
    "Drag to change the order each list appears in on the website. Everything saves to your draft as you type. Dates and amounts show exactly as typed.",
  stepsTitle: "How to apply",
  stepsDescription: "The order families follow. The numbers are added for you.",
  datesTitle: "Key dates",
  datesDescription: "Type dates the way you want them shown, for example 1 February.",
  bringTitle: "What to bring",
  bringDescription: "Documents a family hands in with the form.",
  feesTitle: "Fees",
  feesDescription: "Amounts are shown exactly as typed, e.g. '$1,250 per term'.",
  paymentsTitle: "How to pay",
  paymentsDescription: "Shown under Fees and payment on the Resources page.",
  itemCount: (count: number) => `${count} ${count === 1 ? "item" : "items"}`,
  unconfirmedCount: (count: number) => `${count} need confirming`,
  stripPlaceholder: "Text in [square brackets] shows as a placeholder on the website.",
};

// The order of the section menu. All three need Admissions.
export const ADMISSIONS_SECTIONS: SectionItem[] = [
  { section: AdmissionsSection.Apply, label: "How to apply", icon: FileText, sectionKey: SectionKey.Admissions },
  { section: AdmissionsSection.Dates, label: "Key dates", icon: Calendar, sectionKey: SectionKey.Admissions },
  { section: AdmissionsSection.Fees, label: "Fees & payment", icon: Wallet, sectionKey: SectionKey.Admissions },
];

export const APPLICATION_FORM_COPY = {
  title: "Application form",
  description: "One form, linked from the top of the Admissions page.",
  help: "Parents get this as the download button on the Admissions page.",
  emptyTitle: "No application form yet",
  emptyHint: "Without one, the website says to ask the office for a copy.",
  upload: "Upload form (PDF)",
  replace: "Replace file",
  remove: "Remove",
  removed: "Application form removed.",
  untitled: "Untitled form",
  noSize: "Size unknown",
};

export const STEPS_COPY: RepeaterCopy = {
  itemLabel: "step",
  addLabel: "Add a step",
  emptyTitle: "No steps yet",
  emptyHint: "List what a family does first, second and so on.",
  removed: "Step removed.",
  longList: ADMISSIONS_LONG_LIST_WARNING,
};

export const DATES_COPY: RepeaterCopy = {
  itemLabel: "date",
  addLabel: "Add a date",
  emptyTitle: "No dates yet",
  emptyHint: "Add when applications open and close.",
  removed: "Date removed.",
  longList: ADMISSIONS_LONG_LIST_WARNING,
};

export const BRING_COPY: RepeaterCopy = {
  itemLabel: "item",
  addLabel: "Add an item",
  emptyTitle: "Nothing listed yet",
  emptyHint: "List each document a family needs to bring.",
  removed: "Item removed.",
  longList: ADMISSIONS_LONG_LIST_WARNING,
};

export const FEES_COPY: RepeaterCopy = {
  itemLabel: "fee",
  addLabel: "Add a fee",
  emptyTitle: "No fees yet",
  emptyHint: "Add one line for each grade level or fee.",
  removed: "Fee removed.",
  longList: ADMISSIONS_LONG_LIST_WARNING,
};

export const PAYMENTS_COPY: RepeaterCopy = {
  itemLabel: "payment method",
  addLabel: "Add a payment method",
  emptyTitle: "No payment methods yet",
  emptyHint: "Say how families can pay, for example at the school office.",
  removed: "Payment method removed.",
  longList: ADMISSIONS_LONG_LIST_WARNING,
};

export const STEP_COLUMNS: RepeaterColumn<AdmissionStep>[] = [
  {
    field: AdmissionStepField.Title,
    label: "Step",
    placeholder: "Visit the school",
    className: FIELD_FULL,
    getValue: (row) => row.title,
  },
  {
    field: AdmissionStepField.BodyMd,
    label: "What happens",
    placeholder: "Call the office to arrange a tour.",
    className: FIELD_FULL,
    isMultiline: true,
    canFillFromDetails: true,
    getValue: (row) => row.bodyMd,
  },
];

export const DATE_COLUMNS: RepeaterColumn<AdmissionDate>[] = [
  {
    field: AdmissionDateField.Label,
    label: "Label",
    placeholder: "Applications open",
    className: FIELD_GROW,
    getValue: (row) => row.label,
  },
  {
    field: AdmissionDateField.DateText,
    label: "Date",
    placeholder: "[date]",
    className: FIELD_NARROW,
    getValue: (row) => row.dateText,
  },
];

export const BRING_COLUMNS: RepeaterColumn<RequiredDocument>[] = [
  {
    field: RequiredDocumentField.Label,
    label: "Document",
    placeholder: "Birth certificate",
    className: FIELD_GROW,
    getValue: (row) => row.label,
  },
  {
    field: RequiredDocumentField.Note,
    label: "Note (optional)",
    placeholder: "Original, not a copy",
    className: FIELD_GROW,
    canFillFromDetails: true,
    getValue: (row) => row.note,
  },
];

export const FEE_COLUMNS: RepeaterColumn<Fee>[] = [
  {
    field: FeeField.Level,
    label: "Level",
    placeholder: "Elementary",
    className: FIELD_GROW,
    getValue: (row) => row.level,
  },
  {
    field: FeeField.AmountText,
    label: "Amount",
    placeholder: "[$ amount]",
    className: FIELD_NARROW,
    getValue: (row) => row.amountText,
  },
  {
    field: FeeField.Note,
    label: "Note (optional)",
    placeholder: "Per child",
    className: FIELD_FULL,
    canFillFromDetails: true,
    getValue: (row) => row.note,
  },
];

export const PAYMENT_COLUMNS: RepeaterColumn<PaymentMethod>[] = [
  {
    field: PaymentMethodField.Title,
    label: "Method",
    placeholder: "Bank transfer",
    className: FIELD_FULL,
    getValue: (row) => row.title,
  },
  {
    field: PaymentMethodField.Details,
    label: "Details",
    placeholder: "[Bank], account [number].",
    className: FIELD_FULL,
    isMultiline: true,
    canFillFromDetails: true,
    getValue: (row) => row.details,
  },
];
