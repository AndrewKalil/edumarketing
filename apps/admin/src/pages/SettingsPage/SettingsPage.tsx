

import { SettingsPage as SettingsLayout, PageLoader } from "~components";
import { useSchoolDetails, useSetPageTitle } from "~hooks";

import { AthleticsCard } from "./AthleticsCard";
import { BankDetailsCard } from "./BankDetailsCard";
import { BrandColoursCard } from "./BrandColoursCard";
import { ContactDetailsCard } from "./ContactDetailsCard";
import { useBrandColourSettings, useSchoolYearSettings } from "./hooks";
import { SchoolLogoCard } from "./SchoolLogoCard";
import { SchoolYearCard } from "./SchoolYearCard";
import { SETTINGS_PAGE_COPY } from "./SettingsPage.constants";
import { ThemeOfYearCard } from "./ThemeOfYearCard";

export const SettingsPage = () => {
  useSetPageTitle(SETTINGS_PAGE_COPY.title);
  const { isLoading, schoolId, years, admissionsYearLabel, onCurrentYearChangeHandler } = useSchoolYearSettings();
  const { isBrandingLoading, branding } = useBrandColourSettings();
  const { details, athletics } = useSchoolDetails();

  if (isLoading || isBrandingLoading) return <PageLoader label={SETTINGS_PAGE_COPY.loading} />;

  return (
    <SettingsLayout description={SETTINGS_PAGE_COPY.description}>
      <ContactDetailsCard schoolId={schoolId} details={details} />
      <AthleticsCard schoolId={schoolId} athletics={athletics} />
      <BankDetailsCard schoolId={schoolId} details={details} />
      <SchoolYearCard
        schoolId={schoolId}
        years={years}
        admissionsYearLabel={admissionsYearLabel}
        onCurrentYearChange={onCurrentYearChangeHandler}
      />
      <ThemeOfYearCard currentYear={years.find((year) => year.isCurrent) ?? null} />
      {branding ? <SchoolLogoCard branding={branding} /> : null}
      {branding ? <BrandColoursCard branding={branding} /> : null}
    </SettingsLayout>
  );
};
