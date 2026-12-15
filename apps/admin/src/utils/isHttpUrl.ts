import { HTTP_URL_PATTERN } from "~constants";

// Mirrors the database check on portal addresses: they must start with http:// or https://.
export const isHttpUrl = (value: string): boolean => HTTP_URL_PATTERN.test(value);
