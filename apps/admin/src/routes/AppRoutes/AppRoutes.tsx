import { lazy, Suspense } from "react";
import { Capability, SectionKey } from "@edumarketing/domain";
import { Spin } from "antd";
import { Route, Routes } from "react-router-dom";

import { AppRoute, SchoolRoutePath } from "~constants";

import { PlatformRoute } from "../PlatformRoute";
import { PublicOnlyRoute } from "../PublicOnlyRoute";
import { RequireAuth } from "../RequireAuth";
import { RequireMembership } from "../RequireMembership";
import { RequireScreen } from "../RequireScreen";
import { SchoolIndexRedirect } from "../SchoolIndexRedirect";
import { SchoolResolverRoute } from "../SchoolResolverRoute";
import { SchoolRoute } from "../SchoolRoute";
import { SCHOOL_SCREEN_ROUTES } from "./AppRoutes.constants";

const SchoolsPage = lazy(() => import("~pages").then((module) => ({ default: module.SchoolsPage })));
const CreateSchoolPage = lazy(() => import("~pages").then((module) => ({ default: module.CreateSchoolPage })));
const SchoolDetailPage = lazy(() => import("~pages").then((module) => ({ default: module.SchoolDetailPage })));
const DashboardPage = lazy(() =>
  import("~pages").then((module) => ({ default: module.DashboardPage })),
);
const ConflictsPage = lazy(() =>
  import("~pages").then((module) => ({ default: module.ConflictsPage })),
);
const YearRolloverPage = lazy(() => import("~pages").then((module) => ({ default: module.YearRolloverPage })));
const ApprovalsPage = lazy(() =>
  import("~pages").then((module) => ({ default: module.ApprovalsPage })),
);
const ReviewPage = lazy(() =>
  import("~pages").then((module) => ({ default: module.ReviewPage })),
);
const AnnouncementsPage = lazy(() =>
  import("~pages").then((module) => ({ default: module.AnnouncementsPage })),
);
const AnnouncementEditPage = lazy(() =>
  import("~pages").then((module) => ({ default: module.AnnouncementEditPage })),
);
const EventsPage = lazy(() => import("~pages").then((module) => ({ default: module.EventsPage })));
const EventEditPage = lazy(() => import("~pages").then((module) => ({ default: module.EventEditPage })));
const TermsPage = lazy(() => import("~pages").then((module) => ({ default: module.TermsPage })));
const LunchPage = lazy(() => import("~pages").then((module) => ({ default: module.LunchPage })));
const UniformsPage = lazy(() => import("~pages").then((module) => ({ default: module.UniformsPage })));
const AthleticsPage = lazy(() => import("~pages").then((module) => ({ default: module.AthleticsPage })));
const AdmissionsPage = lazy(() => import("~pages").then((module) => ({ default: module.AdmissionsPage })));
const AcademicsPage = lazy(() => import("~pages").then((module) => ({ default: module.AcademicsPage })));
const AboutPage = lazy(() => import("~pages").then((module) => ({ default: module.AboutPage })));
const SettingsPage = lazy(() => import("~pages").then((module) => ({ default: module.SettingsPage })));
const PeoplePage = lazy(() => import("~pages").then((module) => ({ default: module.PeoplePage })));
const MessagesPage = lazy(() => import("~pages").then((module) => ({ default: module.MessagesPage })));
const ActivityPage = lazy(() => import("~pages").then((module) => ({ default: module.ActivityPage })));
const ProfilePage = lazy(() => import("~pages").then((module) => ({ default: module.ProfilePage })));
const UsersPage = lazy(() => import("~pages").then((module) => ({ default: module.UsersPage })));
const DocumentsPage = lazy(() => import("~pages").then((module) => ({ default: module.DocumentsPage })));
const LoginPage = lazy(() =>
  import("~pages").then((module) => ({ default: module.LoginPage })),
);
const ForgotPasswordPage = lazy(() =>
  import("~pages").then((module) => ({ default: module.ForgotPasswordPage })),
);
const AcceptInvitePage = lazy(() =>
  import("~pages").then((module) => ({ default: module.AcceptInvitePage })),
);
const ResetPasswordPage = lazy(() =>
  import("~pages").then((module) => ({ default: module.ResetPasswordPage })),
);
const NoAccessPage = lazy(() =>
  import("~pages").then((module) => ({ default: module.NoAccessPage })),
);
const SchoolPickerPage = lazy(() =>
  import("~pages").then((module) => ({ default: module.SchoolPickerPage })),
);
const NotFoundPage = lazy(() =>
  import("~pages").then((module) => ({ default: module.NotFoundPage })),
);
const PlaceholderPage = lazy(() =>
  import("~pages").then((module) => ({ default: module.PlaceholderPage })),
);

export const AppRoutes = () => (
  <Suspense fallback={<Spin fullscreen />}>
    <Routes>
      <Route element={<PublicOnlyRoute />}>
        <Route path={AppRoute.Login} element={<LoginPage />} />
        <Route path={AppRoute.ForgotPassword} element={<ForgotPasswordPage />} />
      </Route>
      <Route path={AppRoute.AcceptInvite} element={<AcceptInvitePage />} />
      <Route path={AppRoute.ResetPassword} element={<ResetPasswordPage />} />
      <Route element={<RequireAuth />}>
        <Route path={AppRoute.NoAccess} element={<NoAccessPage />} />
        <Route element={<RequireMembership />}>
          <Route path={AppRoute.Root} element={<SchoolResolverRoute />} />
          <Route path={AppRoute.PickSchool} element={<SchoolPickerPage />} />
          <Route element={<PlatformRoute />}>
            <Route path={AppRoute.PlatformSchools} element={<SchoolsPage />} />
            <Route path={AppRoute.PlatformSchoolNew} element={<CreateSchoolPage />} />
            <Route path={AppRoute.PlatformSchoolDetail} element={<SchoolDetailPage />} />
          </Route>
          <Route path={AppRoute.School} element={<SchoolRoute />}>
            <Route index element={<SchoolIndexRedirect />} />
            <Route path={SchoolRoutePath.Dashboard} element={<DashboardPage />} />
            <Route path={SchoolRoutePath.Review} element={<ReviewPage />} />
            <Route path={SchoolRoutePath.Conflicts} element={<ConflictsPage />} />
            <Route
              path={SchoolRoutePath.Approvals}
              element={
                <RequireScreen capability={Capability.PublishDraft}>
                  <ApprovalsPage />
                </RequireScreen>
              }
            />
            <Route
              path={SchoolRoutePath.YearRollover}
              element={
                <RequireScreen capability={Capability.PublishDraft}>
                  <YearRolloverPage />
                </RequireScreen>
              }
            />
            <Route
              path={SchoolRoutePath.Announcements}
              element={
                <RequireScreen section={SectionKey.Announcements}>
                  <AnnouncementsPage />
                </RequireScreen>
              }
            />
            <Route
              path={SchoolRoutePath.AnnouncementDetail}
              element={
                <RequireScreen section={SectionKey.Announcements}>
                  <AnnouncementEditPage />
                </RequireScreen>
              }
            />
            <Route
              path={SchoolRoutePath.Events}
              element={
                <RequireScreen section={SectionKey.Events}>
                  <EventsPage />
                </RequireScreen>
              }
            />
            <Route
              path={SchoolRoutePath.EventDetail}
              element={
                <RequireScreen section={SectionKey.Events}>
                  <EventEditPage />
                </RequireScreen>
              }
            />
            <Route
              path={SchoolRoutePath.TermDates}
              element={
                <RequireScreen section={SectionKey.Terms}>
                  <TermsPage />
                </RequireScreen>
              }
            />
            <Route
              path={SchoolRoutePath.Lunch}
              element={
                <RequireScreen section={SectionKey.Lunch}>
                  <LunchPage />
                </RequireScreen>
              }
            />
            <Route
              path={SchoolRoutePath.Documents}
              element={
                <RequireScreen section={SectionKey.Documents}>
                  <DocumentsPage />
                </RequireScreen>
              }
            />
            <Route
              path={SchoolRoutePath.Uniforms}
              element={
                <RequireScreen section={SectionKey.Uniforms}>
                  <UniformsPage />
                </RequireScreen>
              }
            />
            <Route
              path={SchoolRoutePath.People}
              element={
                <RequireScreen section={SectionKey.People}>
                  <PeoplePage />
                </RequireScreen>
              }
            />
            <Route
              path={SchoolRoutePath.Athletics}
              element={
                <RequireScreen section={SectionKey.Athletics}>
                  <AthleticsPage />
                </RequireScreen>
              }
            />
            <Route
              path={SchoolRoutePath.Admissions}
              element={
                <RequireScreen section={SectionKey.Admissions}>
                  <AdmissionsPage />
                </RequireScreen>
              }
            />
            <Route
              path={SchoolRoutePath.Academics}
              element={
                <RequireScreen section={SectionKey.Academics}>
                  <AcademicsPage />
                </RequireScreen>
              }
            />
            <Route
              path={SchoolRoutePath.About}
              element={
                <RequireScreen section={SectionKey.About}>
                  <AboutPage />
                </RequireScreen>
              }
            />
            <Route
              path={SchoolRoutePath.Settings}
              element={
                <RequireScreen capability={Capability.ManageSettings}>
                  <SettingsPage />
                </RequireScreen>
              }
            />
            <Route
              path={SchoolRoutePath.Messages}
              element={
                <RequireScreen capability={Capability.SeeMessages}>
                  <MessagesPage />
                </RequireScreen>
              }
            />
            <Route
              path={SchoolRoutePath.Users}
              element={
                <RequireScreen capability={Capability.ManageUsers}>
                  <UsersPage />
                </RequireScreen>
              }
            />
            <Route path={SchoolRoutePath.Activity} element={<ActivityPage />} />
            <Route path={SchoolRoutePath.Profile} element={<ProfilePage />} />
            {SCHOOL_SCREEN_ROUTES.map((screen) => (
              <Route
                key={screen.path}
                path={screen.path}
                element={
                  <RequireScreen section={screen.section} capability={screen.capability}>
                    <PlaceholderPage title={screen.title} />
                  </RequireScreen>
                }
              />
            ))}
            <Route path="*" element={<NotFoundPage />} />
          </Route>
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Route>
    </Routes>
  </Suspense>
);
