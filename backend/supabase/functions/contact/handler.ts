import {
  ErrorCode,
  HTTP_NOT_FOUND,
  HTTP_OK,
  HTTP_SERVER_ERROR,
  HTTP_UNPROCESSABLE,
} from "../_shared/constants.ts";
import { HttpError, jsonResponse, toResponse } from "../_shared/errors.ts";
import { assertPost, readJsonBody } from "../_shared/guard.ts";
import {
  CONTACT_SUBJECT_PREFIX,
  ContactErrorCode,
  FIELD_ERROR_TOPIC,
  HONEYPOT_FIELD,
  HTTP_TOO_MANY_REQUESTS,
  SCHOOL_EMAILS_PER_DAY,
} from "./constants.ts";
import { clientIp, hashIp, isOverLimit, renderMessageEmail } from "./contact.utils.ts";
import type { ContactDeps, ContactSchool } from "./handler.types.ts";
import { ContactInvalidError, parseContact } from "./schema.ts";

const isHoneypotFilled = (body: unknown): boolean =>
  typeof body === "object" &&
  body !== null &&
  Boolean((body as Record<string, unknown>)[HONEYPOT_FIELD]);

const loadSchool = async (
  deps: ContactDeps,
  slug: string,
): Promise<ContactSchool> => {
  const school = await deps.getSchool(slug);
  if (!school) {
    throw new HttpError(HTTP_NOT_FOUND, ErrorCode.NotFound, "School not found");
  }
  return school;
};

export const handleContact = async (
  request: Request,
  deps: ContactDeps,
): Promise<Response> => {
  try {
    assertPost(request);
    const rawBody = await readJsonBody(request);
    if (isHoneypotFilled(rawBody)) return jsonResponse(HTTP_OK, { ok: true }, request);

    const input = await parseContact(rawBody);
    const school = await loadSchool(deps, input.schoolSlug);
    if (!school.contactTopics.includes(input.topic)) {
      throw new ContactInvalidError({ topic: FIELD_ERROR_TOPIC });
    }

    const ipHash = await hashIp(clientIp(request), deps.salt);
    const counts = await deps.abuseCounts({
      schoolId: school.id,
      ipHash,
      email: input.email,
      body: input.message,
    });
    // The same person sending the same text again (a double click, a retry): answer success, store nothing.
    if (counts.isDuplicate) return jsonResponse(HTTP_OK, { ok: true }, request);
    if (isOverLimit(counts)) {
      return jsonResponse(
        HTTP_TOO_MANY_REQUESTS,
        { ok: false, code: ContactErrorCode.RateLimited },
        request,
      );
    }

    let stored: { id: string };
    try {
      stored = await deps.storeMessage({
        schoolId: school.id,
        name: input.name,
        email: input.email,
        phone: input.phone || undefined,
        topic: input.topic,
        body: input.message,
        ipHash,
      });
    } catch (error) {
      console.error("contact store failed", error);
      return jsonResponse(
        HTTP_SERVER_ERROR,
        { ok: false, code: ContactErrorCode.StoreFailed },
        request,
      );
    }

    // Daily email budget spent: the message is stored for staff in Messages, but no more email goes out today.
    if (counts.schoolEmailedDay >= SCHOOL_EMAILS_PER_DAY) {
      console.warn("contact email budget spent for school", school.id);
      return jsonResponse(HTTP_OK, { ok: true }, request);
    }

    try {
      await deps.sendEmail({
        to: school.email ?? deps.fallbackTo,
        replyTo: input.email,
        subject: `${CONTACT_SUBJECT_PREFIX}: ${input.topic}`,
        html: renderMessageEmail({
          schoolName: school.name,
          name: input.name,
          email: input.email,
          phone: input.phone || undefined,
          topic: input.topic,
          message: input.message,
        }),
      });
      await deps.markEmailed(stored.id);
    } catch (error) {
      // Stored with was_emailed = false; the retry job resends it.
      console.error("contact email failed", error);
    }
    return jsonResponse(HTTP_OK, { ok: true }, request);
  } catch (error) {
    if (error instanceof ContactInvalidError) {
      return jsonResponse(
        HTTP_UNPROCESSABLE,
        { ok: false, errors: error.errors },
        request,
      );
    }
    return toResponse(error, request);
  }
};
