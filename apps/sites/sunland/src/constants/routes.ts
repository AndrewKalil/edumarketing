export enum AppRoute {
  Home = "/",
  About = "/about",
  Academics = "/academics",
  Admissions = "/admissions",
  Athletics = "/athletics",
  Achievements = "/achievements",
  Calendar = "/calendar",
  CalendarYear = "/calendar/view",
  Gallery = "/gallery",
  Resources = "/resources",
  Announcements = "/announcements",
  AnnouncementDetail = "/announcements/:slug",
  Courses = "/academics/courses",
  CourseDetail = "/academics/courses/:slug",
  Contact = "/contact",
  Teachers = "/about/teachers",
  NotFound = "*",
}

// Any unknown address would do: this one is rendered at build time into 404.html.
export const NOT_FOUND_PRERENDER_PATH = "/404";

export const ROOT_ROUTE_ID = "root";
export const MAIN_CONTENT_ID = "main";
