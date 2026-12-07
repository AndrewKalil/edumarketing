import type { DatabaseClient } from "../_shared/auth.types.ts";

export interface DeactivateUserDeps {
  caller: DatabaseClient;
  service: DatabaseClient;
}
