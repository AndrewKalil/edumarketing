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
  AnnouncementDetail = "announcements/:announcementId",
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
}

export const SCHOOL_SLUG_PARAM = "schoolSlug";

// The sections of Academics, nested under SchoolRoutePath.Academics.
export enum AcademicsSection {
  Divisions = "divisions",
  Grades = "grades",
  Courses = "courses",
  People = "people",
  SchoolDay = "school-day",
}

export const ACADEMICS_COURSE_PATH = "courses/:courseId";
