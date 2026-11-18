import { Dropdown } from "antd";
import { ChevronsUpDown } from "lucide-react";

import { useUserMenu } from "./UserMenu.hooks";
import styles from "./UserMenu.module.scss";

export const UserMenu = () => {
  const { menu, displayName, roleLabel, initials } = useUserMenu();

  return (
    <Dropdown menu={menu} trigger={["click"]} placement="topLeft">
      <button type="button" className={styles.trigger}>
        <span className={styles.avatar} aria-hidden>
          {initials}
        </span>
        <span className={styles.who}>
          <span className={styles.name}>{displayName}</span>
          <span className={styles.role}>{roleLabel}</span>
        </span>
        <ChevronsUpDown size={14} aria-hidden />
      </button>
    </Dropdown>
  );
};
