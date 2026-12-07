import { SCHOOL_SLUG } from "~constants";

import { CONTACT_FUNCTION_URL, HTTP_TOO_MANY_REQUESTS, HTTP_UNPROCESSABLE } from "./contact.constants";
import { ContactResultStatus } from "./contact.types";
import type { ContactInvalidBody, ContactMessage, ContactResult } from "./contact.types";

// Maps the function's three failure shapes (422 field errors, 429, anything else) to one typed result. Never throws.
export const submitContactMessage = async (message: ContactMessage): Promise<ContactResult> => {
  try {
    const response = await fetch(CONTACT_FUNCTION_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...message, schoolSlug: SCHOOL_SLUG }),
    });
    if (response.ok) return { status: ContactResultStatus.Sent };
    if (response.status === HTTP_TOO_MANY_REQUESTS) return { status: ContactResultStatus.RateLimited };
    if (response.status === HTTP_UNPROCESSABLE) {
      const body = (await response.json()) as ContactInvalidBody;
      return { status: ContactResultStatus.Invalid, errors: body.errors ?? {} };
    }
    return { status: ContactResultStatus.Failed };
  } catch {
    return { status: ContactResultStatus.Failed };
  }
};
