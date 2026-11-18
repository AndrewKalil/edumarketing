import type { SchoolAccess } from "~services";

import type { LandingDestination } from "./resolveLandingSchool.constants";

export interface ResolveLandingSchoolParams {
  schoolAccesses: SchoolAccess[];
  rememberedSchoolSlug: string | null;
}

export type LandingResolution =
  | { destination: LandingDestination.School; schoolSlug: string }
  | { destination: LandingDestination.Picker };
