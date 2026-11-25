import type { Database } from "@edumarketing/backend/types";

import type {
  DocumentType,
  EventCategory,
  LunchItemKind,
  MemberRole,
  PersonCategory,
  PersonDivision,
  PersonGender,
  PersonRole,
  SectionKey,
} from "./enums";

type DatabaseEnums = Database["public"]["Enums"];

type AssertEqual<Left, Right> = [Left] extends [Right] ? ([Right] extends [Left] ? true : never) : never;

// Compile-time guard: adding a value to a DB enum fails typecheck until the TS enum gains it (and the reverse).
export interface EnumParityCheck {
  sectionKey: AssertEqual<`${SectionKey}`, DatabaseEnums["section_key"]>;
  memberRole: AssertEqual<`${MemberRole}`, DatabaseEnums["member_role"]>;
  documentType: AssertEqual<`${DocumentType}`, DatabaseEnums["document_type"]>;
  eventCategory: AssertEqual<`${EventCategory}`, DatabaseEnums["event_category"]>;
  lunchItemKind: AssertEqual<`${LunchItemKind}`, DatabaseEnums["lunch_item_kind"]>;
  personCategory: AssertEqual<`${PersonCategory}`, DatabaseEnums["person_category"]>;
  personRole: AssertEqual<`${PersonRole}`, DatabaseEnums["person_role"]>;
  personGender: AssertEqual<`${PersonGender}`, DatabaseEnums["person_gender"]>;
  personDivision: AssertEqual<`${PersonDivision}`, DatabaseEnums["person_division"]>;
}

export const ENUM_PARITY: EnumParityCheck = {
  sectionKey: true,
  memberRole: true,
  documentType: true,
  eventCategory: true,
  lunchItemKind: true,
  personCategory: true,
  personRole: true,
  personGender: true,
  personDivision: true,
};
