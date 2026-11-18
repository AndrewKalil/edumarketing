import { LandingDestination } from "./resolveLandingSchool.constants";
import type {
  LandingResolution,
  ResolveLandingSchoolParams,
} from "./resolveLandingSchool.types";

// One school, or a remembered school the user can still reach, goes straight in.
// Anything else (several schools, nothing remembered or the memory is stale) shows the picker.
export const resolveLandingSchool = (
  params: ResolveLandingSchoolParams,
): LandingResolution => {
  const { schoolAccesses, rememberedSchoolSlug } = params;

  const rememberedAccess = schoolAccesses.find(
    (access) => access.school.slug === rememberedSchoolSlug,
  );
  if (rememberedAccess) {
    return {
      destination: LandingDestination.School,
      schoolSlug: rememberedAccess.school.slug,
    };
  }

  const [onlyAccess] = schoolAccesses;
  if (schoolAccesses.length === 1 && onlyAccess) {
    return {
      destination: LandingDestination.School,
      schoolSlug: onlyAccess.school.slug,
    };
  }

  return { destination: LandingDestination.Picker };
};
