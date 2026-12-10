## Files
- `SettingsSection` enum; nested routes; `SettingsLayout` already exists as a name: rename the old one to avoid a clash or fold it into `SectionLayout`
- Move cards: ContactDetailsCard→contact; SchoolYearCard, ThemeOfYearCard→school-year; SchoolLogoCard, BrandColoursCard→branding; BankDetailsCard→bank; AthleticsCard→athletics
- Loading hooks split per section so a section loads only its data
