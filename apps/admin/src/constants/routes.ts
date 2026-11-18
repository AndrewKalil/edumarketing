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
}

// Child paths under AppRoute.School (relative, as react-router nests them).
export enum SchoolRoutePath {
  Dashboard = "dashboard",
}

export const SCHOOL_SLUG_PARAM = "schoolSlug";
