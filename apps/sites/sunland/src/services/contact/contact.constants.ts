import { SUPABASE_URL } from "~constants";

export const CONTACT_FUNCTION_URL = `${SUPABASE_URL}/functions/v1/contact`;

export const HTTP_UNPROCESSABLE = 422;
export const HTTP_TOO_MANY_REQUESTS = 429;
