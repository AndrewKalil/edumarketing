import { Calendar, Droplet, ExternalLink, Mail, Trophy, Wallet } from "lucide-react";

import { SettingsSection } from "~constants";
import type { SectionItem } from "~components";

export const SETTINGS_PAGE_COPY = {
  title: "Settings",
  loading: "Loading settings",
  menuLabel: "Settings sections",
  description: "Changes here appear on the website after you publish them.",
};

// The order of the section menu. The whole page is gated by Capability.ManageSettings, so no item carries a section key.
export const SETTINGS_SECTIONS: SectionItem[] = [
  { section: SettingsSection.Contact, label: "Contact details", icon: Mail },
  { section: SettingsSection.SchoolYear, label: "School year", icon: Calendar },
  { section: SettingsSection.Branding, label: "Branding", icon: Droplet },
  { section: SettingsSection.BusinessOffice, label: "Business office", icon: Wallet },
  { section: SettingsSection.Athletics, label: "Athletics", icon: Trophy },
  { section: SettingsSection.Portals, label: "Portals", icon: ExternalLink },
];
