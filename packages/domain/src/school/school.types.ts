// The school facts that list rows can link to.
export interface SchoolDetails {
  phone: string | null;
  email: string | null;
  officeHours: string | null;
  address: string | null;
  bankName: string | null;
  bankCode: string | null;
  bankBranch: string | null;
  bankBranchCode: string | null;
  bankAccountName: string | null;
  bankAccountNumber: string | null;
  businessOfficeHours: string | null;
  businessOfficeEmail: string | null;
}

export interface SchoolProfile extends SchoolDetails {
  schoolId: string;
  // The year admissions are open for, e.g. "2027–28". Shown in website titles.
  admissionsYearLabel: string | null;
  // Whether the athletics page shows "Joining a team", and the text it shows.
  showAthleticsRequirements: boolean;
  athleticsRequirementsMd: string | null;
  // Addresses of the school's parent and teacher portals. Null hides the link.
  parentPortalUrl: string | null;
  teacherPortalUrl: string | null;
}
