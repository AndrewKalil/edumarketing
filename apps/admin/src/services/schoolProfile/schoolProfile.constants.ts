export const SCHOOL_PROFILES_TABLE = "school_profiles";

export enum SchoolProfileField {
  AdmissionsYearLabel = "admissions_year_label",
  Phone = "phone",
  Email = "email",
  OfficeHours = "office_hours",
  Address = "address",
  BankName = "bank_name",
  BankCode = "bank_code",
  BankBranch = "bank_branch",
  BankBranchCode = "bank_branch_code",
  BankAccountName = "bank_account_name",
  BankAccountNumber = "bank_account_number",
  BusinessOfficeHours = "business_office_hours",
  BusinessOfficeEmail = "business_office_email",
  ShowAthleticsRequirements = "show_athletics_requirements",
  AthleticsRequirementsMd = "athletics_requirements_md",
  ParentPortalUrl = "parent_portal_url",
  TeacherPortalUrl = "teacher_portal_url",
}

export const ADMISSIONS_YEAR_MAX_LENGTH = 20;

export const SCHOOL_PROFILE_QUERY_KEYS = {
  bySchool: (schoolId: string) => ["content", "schoolProfile", schoolId],
};
