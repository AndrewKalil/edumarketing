export enum AppRoute {
  Root = "/",
  Login = "/login",
  ForgotPassword = "/forgot-password",
  AcceptInvite = "/accept",
  ResetPassword = "/reset-password",
  NoAccess = "/no-access",
  PickSchool = "/pick-school",
  School = "/s/:schoolSlug",
  SchoolDashboard = "/s/:schoolSlug/dashboard",
  PlatformSchools = "/platform/schools",
  PlatformSchoolNew = "/platform/schools/new",
  PlatformSchoolDetail = "/platform/schools/:schoolSlug",
}

// Child paths under AppRoute.School (relative, as react-router nests them).
export enum SchoolRoutePath {
  Dashboard = "dashboard",
  Announcements = "announcements",
  Events = "events",
  EventDetail = "events/:eventId",
  TermDates = "term-dates",
  Lunch = "lunch",
  Documents = "documents",
  Uniforms = "uniforms",
  // Old address of People; redirects to AcademicsPeople.
  People = "people",
  AcademicsPeople = "academics/people",
  Athletics = "athletics",
  Admissions = "admissions",
  Academics = "academics",
  About = "about",
  Gallery = "gallery",
  Messages = "messages",
  Users = "users",
  Settings = "settings",
  Activity = "activity",
  Profile = "profile",
  Review = "review",
  Approvals = "approvals",
  Conflicts = "conflicts",
  YearRollover = "year-rollover",
  Help = "help",
  HelpGuide = "help/:guideId",
}

export const HELP_GUIDE_ID_PARAM = "guideId";

export const SCHOOL_SLUG_PARAM = "schoolSlug";

// The sections of Academics, nested under SchoolRoutePath.Academics.
export enum AcademicsSection {
  Divisions = "divisions",
  Grades = "grades",
  Courses = "courses",
  Achievements = "achievements",
  People = "people",
  SchoolDay = "school-day",
}

// The sections of Athletics, nested under SchoolRoutePath.Athletics.
export enum AthleticsSection {
  Teams = "teams",
  Honours = "honours",
}

// The sections of Admissions, nested under SchoolRoutePath.Admissions.
export enum AdmissionsSection {
  Apply = "apply",
  Dates = "dates",
  Fees = "fees",
}

// The sections of About, nested under SchoolRoutePath.About.
export enum AboutSection {
  WhyUs = "why-us",
  History = "history",
  Principles = "principles",
}

// The old address of the Business office section; it forwards to the new one.
export const LEGACY_SETTINGS_BANK_PATH = "bank";

// The sections of Settings, nested under SchoolRoutePath.Settings.
export enum SettingsSection {
  Contact = "contact",
  SchoolYear = "school-year",
  Branding = "branding",
  BusinessOffice = "business-office",
  Athletics = "athletics",
  Portals = "portals",
}

export const ACADEMICS_COURSE_PATH = "courses/:courseId";

// The post composer opens over the announcements list: announcements/:announcementId (or "new").
export const ANNOUNCEMENT_ID_PARAM = "announcementId";
export const ANNOUNCEMENT_ID_ROUTE_PARAM_PATH = `:${ANNOUNCEMENT_ID_PARAM}`;
export const ANNOUNCEMENT_NEW_ID = "new";
