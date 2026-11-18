import { PageHeader } from "../PageHeader";
import type { SettingsPageProps } from "./SettingsPage.types";

// Header → grouped cards (design §7.2).
export const SettingsPage = (props: SettingsPageProps) => {
  const { title, description, children } = props;

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title={title} description={description} />
      <div className="flex flex-col gap-4">{children}</div>
    </div>
  );
};
