import { PageLoader, SettingsPage } from "~components";
import { useSchoolDetails, useSetPageTitle } from "~hooks";

import { BankDetailsCard } from "../BankDetailsCard";
import { SETTINGS_PAGE_COPY } from "../SettingsPage.constants";

export const BankDetailsSection = () => {
  useSetPageTitle("Bank details");
  const { isLoading, schoolId, details } = useSchoolDetails();

  if (isLoading) return <PageLoader label={SETTINGS_PAGE_COPY.loading} />;

  return (
    <SettingsPage description={SETTINGS_PAGE_COPY.description}>
      <BankDetailsCard schoolId={schoolId} details={details} />
    </SettingsPage>
  );
};
