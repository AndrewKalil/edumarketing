import type { DatabaseClient } from "../_shared/auth.types.ts";
import type { SendEmail } from "../_shared/email.types.ts";

export interface InviteUserDeps {
  caller: DatabaseClient;
  service: DatabaseClient;
  sendEmail: SendEmail;
  now: () => Date;
  appUrl: string;
}

export type InviteStatus = "invited" | "added" | "resent";
