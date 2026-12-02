export const SCHOOL_PROFILES_TABLE = "school_profiles";

export enum SchoolProfileField {
  AdmissionsYearLabel = "admissions_year_label",
}

export const ADMISSIONS_YEAR_MAX_LENGTH = 20;

export const SCHOOL_PROFILE_QUERY_KEYS = {
  bySchool: (schoolId: string) => ["content", "schoolProfile", schoolId],
};
