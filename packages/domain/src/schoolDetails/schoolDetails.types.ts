import type { SchoolDetails } from "../school";
import type { DetailSuggestionReason, SchoolDetailKey } from "./schoolDetails.constants";

export interface SchoolDetailDefinition {
  // What a row stores in place of the value.
  token: string;
  label: string;
  // A bracketed placeholder that stands for this detail.
  placeholderPattern: RegExp;
  // Words in a row that suggest an empty field is about this detail.
  keywordPattern: RegExp;
  // True when the value is a short code or a common word, so finding it in a row proves nothing.
  isSameValueIgnored?: boolean;
}

export interface ResolveSchoolDetailsOptions {
  text: string;
  details: SchoolDetails;
  isMarkdown?: boolean;
}

export interface DetailSuggestionOptions {
  value: string | null;
  // The other texts of the same row, e.g. its title.
  rowTexts: (string | null)[];
  // True for body-like fields, which may be offered a link while empty.
  canFillEmpty: boolean;
  details: SchoolDetails;
}

export interface DetailSuggestion {
  key: SchoolDetailKey;
  reason: DetailSuggestionReason;
  // The field's text after accepting.
  nextValue: string;
}

export interface DetailRuleOptions extends DetailSuggestionOptions {
  key: SchoolDetailKey;
  text: string;
}

export interface DetailRule {
  reason: DetailSuggestionReason;
  // The field's text after accepting, or null when the rule does not apply.
  getNextValue: (options: DetailRuleOptions) => string | null;
}
