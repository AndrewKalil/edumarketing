import { PageLoader, SettingsPage } from "~components";
import { useSchoolDetails, useSetPageTitle } from "~hooks";

import { ContactDetailsCard } from "../ContactDetailsCard";
import { SETTINGS_PAGE_COPY } from "../SettingsPage.constants";

export const ContactDetailsSection = () => {
  useSetPageTitle("Contact details");
  const { isLoading, schoolId, details } = useSchoolDetails();

  if (isLoading) return <PageLoader label={SETTINGS_PAGE_COPY.loading} />;

  return (
    <SettingsPage description={SETTINGS_PAGE_COPY.description}>
      <ContactDetailsCard schoolId={schoolId} details={details} />
    </SettingsPage>
  );
};
