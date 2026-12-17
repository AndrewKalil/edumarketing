export interface School {
  schoolId: string;
  schoolSlug: string;
  name: string;
  shortName: string;
  timezone: string;
  motto: string | null;
  tagline: string | null;
  athleticsName: string | null;
  address: string | null;
  phone: string | null;
  email: string | null;
  officeHours: string | null;
  bankName: string | null;
  bankCode: string | null;
  bankBranch: string | null;
  bankBranchCode: string | null;
  bankAccountName: string | null;
  bankAccountNumber: string | null;
  businessOfficeHours: string | null;
  businessOfficeEmail: string | null;
  facebookUrl: string | null;
  mapEmbedUrl: string | null;
  contactTopics: string[] | null;
  admissionsYearLabel: string | null;
  showAthleticsRequirements: boolean;
  athleticsRequirementsMd: string | null;
  parentPortalUrl: string | null;
  teacherPortalUrl: string | null;
  brandPrimary: string | null;
  brandAccent: string | null;
  themeTokens: Record<string, string>;
  themeOverrides: Record<string, string>;
  wordmarkLine1: string | null;
  wordmarkLine2: string | null;
  crestPath: string | null;
  crestAlt: string | null;
  shareImagePath: string | null;
  schoolYearLabel: string | null;
  schoolYearStartsOn: string | null;
  schoolYearEndsOn: string | null;
  themeText: string | null;
  themeReference: string | null;
  heroImagePath: string | null;
  heroImageAlt: string | null;
  heroImagePosition: string | null;
  // Visible divisions, for the Academics menu.
  divisions: SchoolDivision[];
  // At least one visible grade has a book list; the menu and footer link to book lists only then.
  hasBookLists: boolean;
  // A founder or ministry team member is listed; the About menu links to their section only then.
  hasMinistry: boolean;
  // At least one handbook is uploaded; the Resources menu links to its section only then.
  hasHandbooks: boolean;
}

export interface SchoolDivision {
  id: string;
  parentId: string | null;
  name: string;
  sortOrder: number;
}

// The row as the database returns it. The theme maps are keyed by CSS variable names.
export interface SchoolRow {
  theme_tokens: Record<string, string> | null;
  theme_overrides: Record<string, string> | null;
  [column: string]: unknown;
}
