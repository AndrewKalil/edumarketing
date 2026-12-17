import { SchoolDetailKey } from "@edumarketing/domain";

import {
  ABOUT_QUERY_KEYS,
  ABOUT_REASONS_TABLE,
  ACADEMICS_QUERY_KEYS,
  ADMISSIONS_QUERY_KEYS,
  ADMISSION_DATES_TABLE,
  ADMISSION_STEPS_TABLE,
  FEES_TABLE,
  HISTORY_ITEMS_TABLE,
  PAYMENT_METHODS_TABLE,
  PRINCIPLES_TABLE,
  REQUIRED_DOCUMENTS_TABLE,
  SchoolProfileField,
  TIMETABLE_SLOTS_TABLE,
  getAdmissionDates,
  getAdmissionSteps,
  getFees,
  getHistoryItems,
  getPaymentMethods,
  getPrinciples,
  getReasons,
  getRequiredDocuments,
  getTimetableSlots,
} from "~services";

import type { DetailUsageSource } from "./useDetailUsage.types";

// The school_profiles columns that rows can link to.
export const DETAIL_FIELD_KEYS: Record<string, SchoolDetailKey> = {
  [SchoolProfileField.Phone]: SchoolDetailKey.Phone,
  [SchoolProfileField.Email]: SchoolDetailKey.Email,
  [SchoolProfileField.OfficeHours]: SchoolDetailKey.OfficeHours,
  [SchoolProfileField.Address]: SchoolDetailKey.Address,
  [SchoolProfileField.BankName]: SchoolDetailKey.BankName,
  [SchoolProfileField.BankCode]: SchoolDetailKey.BankCode,
  [SchoolProfileField.BankBranch]: SchoolDetailKey.BankBranch,
  [SchoolProfileField.BankBranchCode]: SchoolDetailKey.BankBranchCode,
  [SchoolProfileField.BankAccountName]: SchoolDetailKey.BankAccountName,
  [SchoolProfileField.BankAccountNumber]: SchoolDetailKey.BankAccountNumber,
  [SchoolProfileField.BusinessOfficeHours]: SchoolDetailKey.BusinessOfficeHours,
  [SchoolProfileField.BusinessOfficeEmail]: SchoolDetailKey.BusinessOfficeEmail,
};

export const DETAIL_USAGE_SOURCES: DetailUsageSource[] = [
  {
    tableName: PAYMENT_METHODS_TABLE,
    listLabel: "How to pay",
    getQueryKey: ADMISSIONS_QUERY_KEYS.paymentMethods,
    getRows: getPaymentMethods,
    textColumns: ["title", "details"],
  },
  {
    tableName: ADMISSION_STEPS_TABLE,
    listLabel: "How to apply",
    getQueryKey: ADMISSIONS_QUERY_KEYS.steps,
    getRows: getAdmissionSteps,
    textColumns: ["title", "bodyMd"],
  },
  {
    tableName: ADMISSION_DATES_TABLE,
    listLabel: "Key dates",
    getQueryKey: ADMISSIONS_QUERY_KEYS.dates,
    getRows: getAdmissionDates,
    textColumns: ["label", "dateText"],
  },
  {
    tableName: FEES_TABLE,
    listLabel: "Fees",
    getQueryKey: ADMISSIONS_QUERY_KEYS.fees,
    getRows: getFees,
    textColumns: ["level", "amountText", "note"],
  },
  {
    tableName: REQUIRED_DOCUMENTS_TABLE,
    listLabel: "What to bring",
    getQueryKey: ADMISSIONS_QUERY_KEYS.requiredDocuments,
    getRows: getRequiredDocuments,
    textColumns: ["label", "note"],
  },
  {
    tableName: ABOUT_REASONS_TABLE,
    listLabel: "Why us?",
    getQueryKey: ABOUT_QUERY_KEYS.reasons,
    getRows: getReasons,
    textColumns: ["title", "bodyMd"],
  },
  {
    tableName: HISTORY_ITEMS_TABLE,
    listLabel: "Our history",
    getQueryKey: ABOUT_QUERY_KEYS.history,
    getRows: getHistoryItems,
    textColumns: ["yearLabel", "bodyMd"],
  },
  {
    tableName: PRINCIPLES_TABLE,
    listLabel: "Principles",
    getQueryKey: ABOUT_QUERY_KEYS.principles,
    getRows: getPrinciples,
    textColumns: ["title", "bodyMd"],
  },
  {
    tableName: TIMETABLE_SLOTS_TABLE,
    listLabel: "School day",
    getQueryKey: ACADEMICS_QUERY_KEYS.slots,
    getRows: getTimetableSlots,
    textColumns: ["timeText", "activity"],
  },
];
