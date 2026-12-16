import { generatePath } from "react-router-dom";
import type { RouteObject } from "react-router-dom";

import { PageError } from "~components";
import { AppRoute, NOT_FOUND_PRERENDER_PATH, ROOT_ROUTE_ID } from "~constants";
import {
  AboutPage,
  AchievementsPage,
  AcademicsPage,
  CoursesPage,
  AdmissionsPage,
  AnnouncementDetailPage,
  AnnouncementsPage,
  AthleticsPage,
  CalendarPage,
  CalendarYearPage,
  ContactPage,
  CoursePage,
  GalleryPage,
  HomePage,
  NotFoundPage,
  ResourcesPage,
  TeachersPage,
  getAnnouncementSocialPreview, getAnnouncementTitle,
  getAthleticsTitle,
  getCourseTitle,
  loadAboutPage,
  loadAchievementsPage,
  loadAcademicsPage,
  loadCoursesPage,
  loadAdmissionsPage,
  loadAnnouncementDetail,
  loadAnnouncementsPage,
  loadAthleticsPage,
  loadCalendarPage,
  loadCourseDetail,
  loadGalleryPage,
  loadHomePage,
  loadResourcesPage,
  loadTeachersPage,
} from "~pages";
import { getAnnouncements, getCourses, getSchool } from "~services";
import { createPageLoader } from "~utils";

import { App } from "./App";

export const routes: RouteObject[] = [
  {
    id: ROOT_ROUTE_ID,
    path: AppRoute.Home,
    element: <App />,
    loader: createPageLoader(getSchool),
    hydrateFallbackElement: <></>,
    children: [
      {
        errorElement: <PageError />,
        children: [
          { index: true, element: <HomePage />, loader: loadHomePage },
          { path: AppRoute.About, element: <AboutPage />, loader: loadAboutPage, handle: { title: "About us" } },
          { path: AppRoute.Teachers, element: <TeachersPage />, loader: loadTeachersPage, handle: { title: "Teachers" } },
          { path: AppRoute.Academics, element: <AcademicsPage />, loader: loadAcademicsPage, handle: { title: "Academics" } },
          { path: AppRoute.Courses, element: <CoursesPage />, loader: loadCoursesPage, handle: { title: "Courses" } },
          {
            path: AppRoute.CourseDetail,
            element: <CoursePage />,
            loader: loadCourseDetail,
            handle: { title: "Academics", getTitle: getCourseTitle },
          },
          { path: AppRoute.Admissions, element: <AdmissionsPage />, loader: loadAdmissionsPage, handle: { title: "Admissions" } },
          {
            path: AppRoute.Athletics,
            element: <AthleticsPage />,
            loader: loadAthleticsPage,
            handle: { title: "Athletics", getTitle: getAthleticsTitle },
          },
          {
            path: AppRoute.Achievements,
            element: <AchievementsPage />,
            loader: loadAchievementsPage,
            handle: { title: "Achievements" },
          },
          { path: AppRoute.Calendar, element: <CalendarPage />, loader: loadCalendarPage, handle: { title: "Calendar" } },
          {
            path: AppRoute.CalendarYear,
            element: <CalendarYearPage />,
            loader: loadCalendarPage,
            handle: { title: "Calendar" },
          },
          { path: AppRoute.Gallery, element: <GalleryPage />, loader: loadGalleryPage, handle: { title: "Gallery" } },
          {
            path: AppRoute.Resources,
            element: <ResourcesPage />,
            loader: loadResourcesPage,
            handle: { title: "Parent resources" },
          },
          {
            path: AppRoute.Announcements,
            element: <AnnouncementsPage />,
            loader: loadAnnouncementsPage,
            handle: { title: "Announcements" },
          },
          {
            path: AppRoute.AnnouncementDetail,
            element: <AnnouncementDetailPage />,
            loader: loadAnnouncementDetail,
            handle: {
              title: "Announcements",
              getTitle: getAnnouncementTitle,
              getSocialPreview: getAnnouncementSocialPreview,
            },
          },
          { path: AppRoute.Contact, element: <ContactPage />, handle: { title: "Contact us" } },
          { path: AppRoute.NotFound, element: <NotFoundPage />, handle: { title: "Page not found" } },
        ],
      },
    ],
  },
];

const FIXED_PATHS: string[] = [
  AppRoute.Home,
  AppRoute.About,
  AppRoute.Teachers,
  AppRoute.Academics,
  AppRoute.Courses,
  AppRoute.Admissions,
  AppRoute.Athletics,
  AppRoute.Achievements,
  AppRoute.Calendar,
  AppRoute.CalendarYear,
  AppRoute.Gallery,
  AppRoute.Resources,
  AppRoute.Announcements,
  AppRoute.Contact,
];

// Every page that is written to disk at build time. Announcements published later open in the browser.
export const getPrerenderPaths = async (): Promise<string[]> => {
  const [announcements, courses] = await Promise.all([getAnnouncements(), getCourses()]);
  return [
    ...FIXED_PATHS,
    NOT_FOUND_PRERENDER_PATH,
    ...announcements.map(({ slug }) => generatePath(AppRoute.AnnouncementDetail, { slug })),
    ...courses.map(({ slug }) => generatePath(AppRoute.CourseDetail, { slug })),
  ];
};
