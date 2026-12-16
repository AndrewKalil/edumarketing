import { useCallback, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import type { MenuProps } from "antd";

import { SchoolRoutePath } from "~constants";
import { useMembership, useSession } from "~providers";

import {
  MEMBER_ROLE_LABELS,
  PLATFORM_ADMIN_LABEL,
  USER_MENU_COPY,
  UserMenuKey,
} from "./UserMenu.constants";
import { getInitials } from "./UserMenu.utils";

export const useUserMenu = () => {
  const navigate = useNavigate();
  const { user, onSignOutHandler } = useSession();
  const { membership } = useMembership();

  const metadataName = user?.user_metadata?.full_name;
  const displayName = typeof metadataName === "string" && metadataName ? metadataName : (user?.email ?? "");
  const roleLabel = membership.role ? MEMBER_ROLE_LABELS[membership.role] : PLATFORM_ADMIN_LABEL;

  const onMenuClickHandler: NonNullable<MenuProps["onClick"]> = useCallback(
    (info) => {
      if (info.key === UserMenuKey.Profile) {
        navigate(SchoolRoutePath.Profile);
        return;
      }
      if (info.key === UserMenuKey.Help) {
        navigate(SchoolRoutePath.Help);
        return;
      }
      void onSignOutHandler();
    },
    [navigate, onSignOutHandler],
  );

  const menu: MenuProps = useMemo(
    () => ({
      items: [
        { key: UserMenuKey.Profile, label: USER_MENU_COPY.profile },
        { key: UserMenuKey.Help, label: USER_MENU_COPY.help },
        { key: UserMenuKey.SignOut, label: USER_MENU_COPY.signOut, danger: true },
      ],
      onClick: onMenuClickHandler,
    }),
    [onMenuClickHandler],
  );

  return { menu, displayName, roleLabel, initials: getInitials(displayName) };
};
