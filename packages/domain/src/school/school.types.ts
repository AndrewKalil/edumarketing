// The school facts that list rows can link to.
export interface SchoolDetails {
  phone: string | null;
  email: string | null;
  officeHours: string | null;
  address: string | null;
  bankName: string | null;
  bankAccountNumber: string | null;
}

export interface SchoolProfile extends SchoolDetails {
  schoolId: string;
  // The year admissions are open for, e.g. "2027–28". Shown in website titles.
  admissionsYearLabel: string | null;
}
