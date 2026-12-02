import { Spin } from "antd";

import { SettingsPage as SettingsLayout } from "~components";
import { useSetPageTitle } from "~hooks";

import { useSchoolYearSettings } from "./hooks";
import { SchoolYearCard } from "./SchoolYearCard";
import { SETTINGS_PAGE_COPY } from "./SettingsPage.constants";

export const SettingsPage = () => {
  useSetPageTitle(SETTINGS_PAGE_COPY.title);
  const { isLoading, schoolId, years, admissionsYearLabel, onCurrentYearChangeHandler } = useSchoolYearSettings();

  if (isLoading) return <Spin aria-label={SETTINGS_PAGE_COPY.loading} />;

  return (
    <SettingsLayout description={SETTINGS_PAGE_COPY.description}>
      <SchoolYearCard
        schoolId={schoolId}
        years={years}
        admissionsYearLabel={admissionsYearLabel}
        onCurrentYearChange={onCurrentYearChangeHandler}
      />
    </SettingsLayout>
  );
};
