import { SectionLayout } from "~components";
import { SchoolRoutePath } from "~constants";

import { SETTINGS_PAGE_COPY, SETTINGS_SECTIONS } from "../SettingsPage.constants";

// Settings: the open section on the left, the section menu on the right (a bottom sheet on phones).
export const SettingsLayout = () => (
  <SectionLayout items={SETTINGS_SECTIONS} menuLabel={SETTINGS_PAGE_COPY.menuLabel} rootSegment={SchoolRoutePath.Settings} />
);
