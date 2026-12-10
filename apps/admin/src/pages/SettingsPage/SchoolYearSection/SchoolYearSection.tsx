import { PageLoader, SettingsPage } from "~components";
import { useSetPageTitle } from "~hooks";

import { useSchoolYearSettings } from "../hooks";
import { SchoolYearCard } from "../SchoolYearCard";
import { SETTINGS_PAGE_COPY } from "../SettingsPage.constants";
import { ThemeOfYearCard } from "../ThemeOfYearCard";

export const SchoolYearSection = () => {
  useSetPageTitle("School year");
  const { isLoading, schoolId, years, admissionsYearLabel, onCurrentYearChangeHandler } = useSchoolYearSettings();

  if (isLoading) return <PageLoader label={SETTINGS_PAGE_COPY.loading} />;

  return (
    <SettingsPage description={SETTINGS_PAGE_COPY.description}>
      <SchoolYearCard
        schoolId={schoolId}
        years={years}
        admissionsYearLabel={admissionsYearLabel}
        onCurrentYearChange={onCurrentYearChangeHandler}
      />
      <ThemeOfYearCard currentYear={years.find((year) => year.isCurrent) ?? null} />
    </SettingsPage>
  );
};
