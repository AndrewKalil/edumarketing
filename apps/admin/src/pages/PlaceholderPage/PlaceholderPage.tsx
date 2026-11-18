import { Typography } from "antd";

import { useSetPageTitle } from "~hooks";

import type { PlaceholderPageProps } from "./PlaceholderPage.types";

// Stands in for a menu screen until its own ticket builds it, so every nav link resolves inside the shell.
export const PlaceholderPage = (props: PlaceholderPageProps) => {
  const { title } = props;
  useSetPageTitle(title);

  return (
    <div className="flex flex-col gap-2">
      <Typography.Title level={3}>{title}</Typography.Title>
      <Typography.Text type="secondary">This screen is built in a later ticket.</Typography.Text>
    </div>
  );
};
