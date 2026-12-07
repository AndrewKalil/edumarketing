import type { ContactFieldErrors } from "~services";

import { CONTACT_FIELD_ID_PREFIX } from "./ContactForm.constants";
import type { ContactFieldIssue } from "./ContactForm.types";

export const getFieldId = (name: string): string => `${CONTACT_FIELD_ID_PREFIX}${name}`;

export const getFieldIssues = (errors: ContactFieldErrors): ContactFieldIssue[] =>
  (Object.entries(errors) as Array<[keyof ContactFieldErrors, string | undefined]>)
    .filter((entry): entry is [keyof ContactFieldErrors, string] => Boolean(entry[1]))
    .map(([name, message]) => ({ name, message }));
