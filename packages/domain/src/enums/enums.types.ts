import type { Database } from "@edumarketing/backend/types";

import type { DocumentType, EventCategory, MemberRole, SectionKey } from "./enums";

type DatabaseEnums = Database["public"]["Enums"];

type AssertEqual<Left, Right> = [Left] extends [Right] ? ([Right] extends [Left] ? true : never) : never;

// Compile-time guard: adding a value to a DB enum fails typecheck until the TS enum gains it (and the reverse).
export interface EnumParityCheck {
  sectionKey: AssertEqual<`${SectionKey}`, DatabaseEnums["section_key"]>;
  memberRole: AssertEqual<`${MemberRole}`, DatabaseEnums["member_role"]>;
  documentType: AssertEqual<`${DocumentType}`, DatabaseEnums["document_type"]>;
  eventCategory: AssertEqual<`${EventCategory}`, DatabaseEnums["event_category"]>;
}

export const ENUM_PARITY: EnumParityCheck = {
  sectionKey: true,
  memberRole: true,
  documentType: true,
  eventCategory: true,
};
