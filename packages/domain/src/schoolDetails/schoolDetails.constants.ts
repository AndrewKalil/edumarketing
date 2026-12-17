import type { SchoolDetailDefinition } from "./schoolDetails.types";

// Each value is the property of SchoolDetails it reads.
export enum SchoolDetailKey {
  Phone = "phone",
  Email = "email",
  OfficeHours = "officeHours",
  Address = "address",
  BankName = "bankName",
  BankCode = "bankCode",
  BankBranch = "bankBranch",
  BankBranchCode = "bankBranchCode",
  BankAccountName = "bankAccountName",
  BankAccountNumber = "bankAccountNumber",
  BusinessOfficeHours = "businessOfficeHours",
  BusinessOfficeEmail = "businessOfficeEmail",
}

export enum DetailSuggestionReason {
  Placeholder = "placeholder",
  SameValue = "sameValue",
  EmptyField = "emptyField",
}

// The placeholder aliases are a closed list on purpose: "[number]", "[$]" or "[Date]" must not match.
export const SCHOOL_DETAILS: Record<SchoolDetailKey, SchoolDetailDefinition> = {
  [SchoolDetailKey.Phone]: {
    token: "{phone}",
    label: "School phone",
    placeholderPattern: /\[(?:phone|phone number|[\dx]{3}-[\dx]{3}-[\dx]{4})\]/i,
    keywordPattern: /\b(?:phone|telephone|call)\b/i,
  },
  [SchoolDetailKey.Email]: {
    token: "{email}",
    label: "School email",
    placeholderPattern: /\[(?:email|office@email)\]/i,
    keywordPattern: /\b(?:email|e-mail)\b/i,
  },
  [SchoolDetailKey.OfficeHours]: {
    token: "{office hours}",
    label: "Office hours",
    placeholderPattern: /\[(?:hours|office hours)\]/i,
    keywordPattern: /\bhours\b/i,
  },
  [SchoolDetailKey.Address]: {
    token: "{address}",
    label: "School address",
    placeholderPattern: /\[(?:address|street address|school address)\]/i,
    keywordPattern: /\baddress\b/i,
  },
  [SchoolDetailKey.BankName]: {
    token: "{bank}",
    label: "Bank name",
    placeholderPattern: /\[(?:bank|bank name)\]/i,
    keywordPattern: /\bbank\b/i,
  },
  [SchoolDetailKey.BankCode]: {
    token: "{bank code}",
    label: "Bank code",
    placeholderPattern: /\[bank code\]/i,
    keywordPattern: /\bbank code\b/i,
    isSameValueIgnored: true,
  },
  [SchoolDetailKey.BankBranch]: {
    token: "{branch}",
    label: "Bank branch",
    placeholderPattern: /\[(?:branch|bank branch)\]/i,
    keywordPattern: /\bbranch\b/i,
    isSameValueIgnored: true,
  },
  [SchoolDetailKey.BankBranchCode]: {
    token: "{branch code}",
    label: "Branch code",
    placeholderPattern: /\[branch code\]/i,
    keywordPattern: /\bbranch code\b/i,
    isSameValueIgnored: true,
  },
  [SchoolDetailKey.BankAccountName]: {
    token: "{account name}",
    label: "Bank account name",
    placeholderPattern: /\[account name\]/i,
    keywordPattern: /\baccount name\b/i,
  },
  [SchoolDetailKey.BankAccountNumber]: {
    token: "{account number}",
    label: "Bank account number",
    // A bare "[number]" only counts directly after the word "account".
    placeholderPattern: /\[(?:account number|bank account number)\]|(?<=\baccount\s+)\[number\]/i,
    keywordPattern: /\baccount\b/i,
  },
  [SchoolDetailKey.BusinessOfficeHours]: {
    token: "{business hours}",
    label: "Business office hours",
    placeholderPattern: /\[(?:business hours|business office hours)\]/i,
    keywordPattern: /\b(?:business hours|payment hours)\b/i,
  },
  [SchoolDetailKey.BusinessOfficeEmail]: {
    token: "{business email}",
    label: "Business office email",
    placeholderPattern: /\[(?:business email|business office email)\]/i,
    keywordPattern: /\b(?:business email|receipts?)\b/i,
  },
};

export const DETAIL_TOKEN_PATTERN = new RegExp(
  Object.values(SCHOOL_DETAILS)
    .map((definition) => definition.token.replace(/[{}]/g, "\\$&"))
    .join("|"),
  "g",
);

export const LINE_BREAK_PATTERN = /\r?\n/;
export const TRAILING_COMMA_PATTERN = /,+$/;
export const ONE_LINE_SEPARATOR = ", ";
export const MARKDOWN_SPECIAL_PATTERN = /[\\*_`~]/g;
