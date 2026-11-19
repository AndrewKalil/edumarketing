import type { SettingsPageProps } from "./SettingsPage.types";

// Header → grouped cards (design §7.2). Title in breadcrumb only.
export const SettingsPage = (props: SettingsPageProps) => {
  const { description, children } = props;

  return (
    <div className="flex flex-col gap-6">
      {description ? <p className="m-0 text-sm text-[color:var(--color-muted)]">{description}</p> : null}
      <div className="flex flex-col gap-4">{children}</div>
    </div>
  );
};
