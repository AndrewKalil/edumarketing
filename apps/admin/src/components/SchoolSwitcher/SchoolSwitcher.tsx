import { Button, Dropdown } from "antd";
import { ChevronsUpDown } from "lucide-react";

import { useSchoolSwitcher } from "./SchoolSwitcher.hooks";

// Lives in the sidebar header once the app shell exists (ticket 03). Hidden for single-school users.
export const SchoolSwitcher = () => {
  const { menu, currentSchoolName, isVisible } = useSchoolSwitcher();

  if (!isVisible) return null;

  return (
    <Dropdown menu={menu} trigger={["click"]}>
      <Button icon={<ChevronsUpDown size={14} />}>{currentSchoolName}</Button>
    </Dropdown>
  );
};
