import { array, object, string } from "yup";

import { EMAIL_FIELD } from "~constants";
import { EDITOR_ROLE, SECTION_EDITOR_ROLE } from "~services";

import { USERS_PAGE_COPY } from "../UsersPage.constants";
import type { InviteFormValues } from "./InviteDialog.types";

export const INVITE_DIALOG_COPY = {
  title: "Invite someone",
  submit: "Send invitation",
  cancel: "Cancel",
  email: "Email",
  fullName: "Name",
  fullNameHelp: "Optional. They can change it themselves.",
  role: "Role",
  sections: "Sections",
  emailPlaceholder: "name@school.org",
} as const;

export const INVITE_FORM_INITIAL_VALUES: InviteFormValues = {
  email: "",
  fullName: "",
  role: EDITOR_ROLE,
  sections: [],
};

// Mirrors the database rule: a section editor needs at least one section; other roles have none.
export const INVITE_FORM_SCHEMA = object({
  email: EMAIL_FIELD,
  fullName: string().trim(),
  role: string().required(),
  sections: array(string().required()).when("role", {
    is: SECTION_EDITOR_ROLE,
    then: (schema) => schema.min(1, USERS_PAGE_COPY.sectionsRequired),
  }),
});
