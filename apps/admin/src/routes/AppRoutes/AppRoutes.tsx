import { lazy, Suspense } from "react";
import { Capability, SectionKey } from "@edumarketing/domain";
import { Spin } from "antd";
import { Navigate, Route, Routes } from "react-router-dom";

import {
  ACADEMICS_COURSE_PATH,
  ANNOUNCEMENT_ID_ROUTE_PARAM_PATH,
  AcademicsSection,
  AboutSection,
  SettingsSection,
  AdmissionsSection,
  AthleticsSection,
  AppRoute,
  LEGACY_SETTINGS_BANK_PATH,
  SchoolRoutePath,
} from "~constants";

import { PlatformRoute } from "../PlatformRoute";
import { PublicOnlyRoute } from "../PublicOnlyRoute";
import { RequireAnySection } from "../RequireAnySection";
import { RequireAuth } from "../RequireAuth";
import { RequireMembership } from "../RequireMembership";
import { RequireScreen } from "../RequireScreen";
import { SchoolIndexRedirect } from "../SchoolIndexRedirect";
import { SchoolResolverRoute } from "../SchoolResolverRoute";
import { SchoolRoute } from "../SchoolRoute";
import { ACADEMICS_LAYOUT_SECTIONS, SCHOOL_SCREEN_ROUTES } from "./AppRoutes.constants";
import { PeopleRedirect } from "./PeopleRedirect";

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
const EventsPage = lazy(() => import("~pages").then((module) => ({ default: module.EventsPage })));
const EventEditPage = lazy(() => import("~pages").then((module) => ({ default: module.EventEditPage })));
const TermsPage = lazy(() => import("~pages").then((module) => ({ default: module.TermsPage })));
const LunchPage = lazy(() => import("~pages").then((module) => ({ default: module.LunchPage })));
const UniformsPage = lazy(() => import("~pages").then((module) => ({ default: module.UniformsPage })));
const GalleryPage = lazy(() => import("~pages").then((module) => ({ default: module.GalleryPage })));
const AthleticsLayout = lazy(() => import("~pages").then((module) => ({ default: module.AthleticsLayout })));
const AthleticsIndexRedirect = lazy(() =>
  import("~pages").then((module) => ({ default: module.AthleticsIndexRedirect })),
);
const TeamsSection = lazy(() => import("~pages").then((module) => ({ default: module.TeamsSection })));
const HonoursSection = lazy(() => import("~pages").then((module) => ({ default: module.HonoursSection })));
const AdmissionsLayout = lazy(() => import("~pages").then((module) => ({ default: module.AdmissionsLayout })));
const AdmissionsIndexRedirect = lazy(() =>
  import("~pages").then((module) => ({ default: module.AdmissionsIndexRedirect })),
);
const ApplySection = lazy(() => import("~pages").then((module) => ({ default: module.ApplySection })));
const DatesSection = lazy(() => import("~pages").then((module) => ({ default: module.DatesSection })));
const FeesSection = lazy(() => import("~pages").then((module) => ({ default: module.FeesSection })));
const AcademicsLayout = lazy(() => import("~pages").then((module) => ({ default: module.AcademicsLayout })));
const AcademicsIndexRedirect = lazy(() =>
  import("~pages").then((module) => ({ default: module.AcademicsIndexRedirect })),
);
const DivisionsSection = lazy(() => import("~pages").then((module) => ({ default: module.DivisionsSection })));
const GradesSection = lazy(() => import("~pages").then((module) => ({ default: module.GradesSection })));
const CoursesSection = lazy(() => import("~pages").then((module) => ({ default: module.CoursesSection })));
const AchievementsSection = lazy(() => import("~pages").then((module) => ({ default: module.AchievementsSection })));
const CourseEditPage = lazy(() =>
  import("~pages").then((module) => ({ default: module.CourseEditPage })),
);
const SchoolDaySection = lazy(() => import("~pages").then((module) => ({ default: module.SchoolDaySection })));
const AboutLayout = lazy(() => import("~pages").then((module) => ({ default: module.AboutLayout })));
const AboutIndexRedirect = lazy(() => import("~pages").then((module) => ({ default: module.AboutIndexRedirect })));
const WhyUsSection = lazy(() => import("~pages").then((module) => ({ default: module.WhyUsSection })));
const HistorySection = lazy(() => import("~pages").then((module) => ({ default: module.HistorySection })));
const PrinciplesSection = lazy(() => import("~pages").then((module) => ({ default: module.PrinciplesSection })));
const SettingsLayout = lazy(() => import("~pages").then((module) => ({ default: module.SettingsLayout })));
const SettingsIndexRedirect = lazy(() => import("~pages").then((module) => ({ default: module.SettingsIndexRedirect })));
const ContactDetailsSection = lazy(() => import("~pages").then((module) => ({ default: module.ContactDetailsSection })));
const SchoolYearSection = lazy(() => import("~pages").then((module) => ({ default: module.SchoolYearSection })));
const BrandingSection = lazy(() => import("~pages").then((module) => ({ default: module.BrandingSection })));
const BusinessOfficeSection = lazy(() =>
  import("~pages").then((module) => ({ default: module.BusinessOfficeSection })),
);
const SettingsAthleticsSection = lazy(() => import("~pages").then((module) => ({ default: module.SettingsAthleticsSection })));
const SettingsPortalsSection = lazy(() => import("~pages").then((module) => ({ default: module.SettingsPortalsSection })));
const PeoplePage = lazy(() => import("~pages").then((module) => ({ default: module.PeoplePage })));
const MessagesPage = lazy(() => import("~pages").then((module) => ({ default: module.MessagesPage })));
const ActivityPage = lazy(() => import("~pages").then((module) => ({ default: module.ActivityPage })));
const ProfilePage = lazy(() => import("~pages").then((module) => ({ default: module.ProfilePage })));
const HelpPage = lazy(() => import("~pages").then((module) => ({ default: module.HelpPage })));
const HelpGuidePage = lazy(() => import("~pages").then((module) => ({ default: module.HelpGuidePage })));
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
            >
              {/* The post composer opens over the list; the page reads :announcementId. */}
              <Route path={ANNOUNCEMENT_ID_ROUTE_PARAM_PATH} element={null} />
            </Route>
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
            <Route path={SchoolRoutePath.People} element={<PeopleRedirect />} />
            <Route
              path={SchoolRoutePath.Athletics}
              element={
                <RequireScreen section={SectionKey.Athletics}>
                  <AthleticsLayout />
                </RequireScreen>
              }
            >
              <Route index element={<AthleticsIndexRedirect />} />
              <Route path={AthleticsSection.Teams} element={<TeamsSection />} />
              <Route path={AthleticsSection.Honours} element={<HonoursSection />} />
            </Route>
            <Route
              path={SchoolRoutePath.Gallery}
              element={
                <RequireScreen section={SectionKey.Gallery}>
                  <GalleryPage />
                </RequireScreen>
              }
            />
            <Route
              path={SchoolRoutePath.Admissions}
              element={
                <RequireScreen section={SectionKey.Admissions}>
                  <AdmissionsLayout />
                </RequireScreen>
              }
            >
              <Route index element={<AdmissionsIndexRedirect />} />
              <Route path={AdmissionsSection.Apply} element={<ApplySection />} />
              <Route path={AdmissionsSection.Dates} element={<DatesSection />} />
              <Route path={AdmissionsSection.Fees} element={<FeesSection />} />
            </Route>
            <Route
              path={SchoolRoutePath.Academics}
              element={
                <RequireAnySection sections={ACADEMICS_LAYOUT_SECTIONS}>
                  <AcademicsLayout />
                </RequireAnySection>
              }
            >
              <Route index element={<AcademicsIndexRedirect />} />
              <Route
                path={AcademicsSection.Divisions}
                element={
                  <RequireScreen section={SectionKey.Academics}>
                    <DivisionsSection />
                  </RequireScreen>
                }
              />
              <Route
                path={AcademicsSection.Grades}
                element={
                  <RequireScreen section={SectionKey.Academics}>
                    <GradesSection />
                  </RequireScreen>
                }
              />
              <Route
                path={AcademicsSection.Courses}
                element={
                  <RequireScreen section={SectionKey.Academics}>
                    <CoursesSection />
                  </RequireScreen>
                }
              />
              <Route
                path={AcademicsSection.Achievements}
                element={
                  <RequireScreen section={SectionKey.Academics}>
                    <AchievementsSection />
                  </RequireScreen>
                }
              />
              <Route
                path={ACADEMICS_COURSE_PATH}
                element={
                  <RequireScreen section={SectionKey.Academics}>
                    <CourseEditPage />
                  </RequireScreen>
                }
              />
              <Route
                path={AcademicsSection.People}
                element={
                  <RequireScreen section={SectionKey.People}>
                    <PeoplePage />
                  </RequireScreen>
                }
              />
              <Route
                path={AcademicsSection.SchoolDay}
                element={
                  <RequireScreen section={SectionKey.Academics}>
                    <SchoolDaySection />
                  </RequireScreen>
                }
              />
            </Route>
            <Route
              path={SchoolRoutePath.About}
              element={
                <RequireScreen section={SectionKey.About}>
                  <AboutLayout />
                </RequireScreen>
              }
            >
              <Route index element={<AboutIndexRedirect />} />
              <Route path={AboutSection.WhyUs} element={<WhyUsSection />} />
              <Route path={AboutSection.History} element={<HistorySection />} />
              <Route path={AboutSection.Principles} element={<PrinciplesSection />} />
            </Route>
            <Route
              path={SchoolRoutePath.Settings}
              element={
                <RequireScreen capability={Capability.ManageSettings}>
                  <SettingsLayout />
                </RequireScreen>
              }
            >
              <Route index element={<SettingsIndexRedirect />} />
              <Route path={SettingsSection.Contact} element={<ContactDetailsSection />} />
              <Route path={SettingsSection.SchoolYear} element={<SchoolYearSection />} />
              <Route path={SettingsSection.Branding} element={<BrandingSection />} />
              <Route path={SettingsSection.BusinessOffice} element={<BusinessOfficeSection />} />
              <Route path={LEGACY_SETTINGS_BANK_PATH} element={<Navigate to={`../${SettingsSection.BusinessOffice}`} replace />} />
              <Route path={SettingsSection.Athletics} element={<SettingsAthleticsSection />} />
              <Route path={SettingsSection.Portals} element={<SettingsPortalsSection />} />
            </Route>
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
            <Route path={SchoolRoutePath.Help} element={<HelpPage />} />
            <Route path={SchoolRoutePath.HelpGuide} element={<HelpGuidePage />} />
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
