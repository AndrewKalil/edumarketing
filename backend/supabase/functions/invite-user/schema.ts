import { boolean, object, string } from "npm:yup";
import type { InferType } from "npm:yup";

import { MemberRole } from "../_shared/constants.ts";
import {
  emailField,
  roleField,
  sectionsField,
  uuidField,
} from "../_shared/schema.ts";

const SECTIONS_NEEDED = "A section editor needs at least one section";
const SECTIONS_NOT_ALLOWED = "Only section editors can have sections";

export const inviteUserSchema = object({
  schoolId: uuidField(),
  email: emailField(),
  fullName: string().trim().optional(),
  role: roleField(),
  sections: sectionsField(),
  resend: boolean().default(false),
}).test("sections-match-role", SECTIONS_NEEDED, function (value) {
  const sectionCount = value.sections?.length ?? 0;
  if (value.role === MemberRole.SectionEditor && sectionCount === 0) {
    return this.createError({ message: SECTIONS_NEEDED });
  }
  if (value.role !== MemberRole.SectionEditor && sectionCount > 0) {
    return this.createError({ message: SECTIONS_NOT_ALLOWED });
  }
  return true;
});

export type InviteUserRequest = InferType<typeof inviteUserSchema>;
