import { SettingsPage as SettingsLayout } from "~components";
import { useSetPageTitle } from "~hooks";

import { AccessCard } from "./AccessCard";
import { EmailCard } from "./EmailCard";
import { NameCard } from "./NameCard";
import { PasswordCard } from "./PasswordCard";
import { PROFILE_PAGE_COPY } from "./ProfilePage.constants";
import { SessionsCard } from "./SessionsCard";

export const ProfilePage = () => {
  useSetPageTitle(PROFILE_PAGE_COPY.title);

  return (
    <SettingsLayout description={PROFILE_PAGE_COPY.description}>
      <NameCard />
      <EmailCard />
      <PasswordCard />
      <AccessCard />
      <SessionsCard />
    </SettingsLayout>
  );
};
