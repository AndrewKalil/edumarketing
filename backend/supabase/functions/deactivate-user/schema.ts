import { object } from "npm:yup";
import type { InferType } from "npm:yup";

import { uuidField } from "../_shared/schema.ts";

export const deactivateUserSchema = object({
  memberId: uuidField(),
});

export type DeactivateUserRequest = InferType<typeof deactivateUserSchema>;
