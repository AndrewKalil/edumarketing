import { useCallback } from "react";
import { Avatar, Tag } from "antd";
import { ChevronRight } from "lucide-react";

import { ROLE_LABELS, SECTION_EDITOR_ROLE, SECTION_LABELS, USER_STATUS_LABELS } from "~services";

import { USER_STATUS_TAG_COLORS, USERS_PAGE_COPY } from "../UsersPage.constants";
import { formatLastSignIn, getInitials, getUserDisplayName } from "../UsersPage.utils";
import type { UserRowProps } from "./UserRow.types";

const CHEVRON_SIZE = 14;

// One person: avatar and name, role, section chips (section editors only), status, last sign-in.
export const UserRow = (props: UserRowProps) => {
  const { user, now, timezone, onSelect } = props;
  const { fullName, email, role, sections, status, lastSignInAt } = user;
  const displayName = getUserDisplayName(user);

  const onRowClickHandler = useCallback(() => onSelect(user), [onSelect, user]);

  return (
    <tr onClick={onRowClickHandler}>
      <td>
        <div className="flex items-center gap-3">
          <Avatar size="small">{getInitials(displayName)}</Avatar>
          <div className="flex min-w-0 flex-col">
            <span className="font-medium">{fullName?.trim() || USERS_PAGE_COPY.noName}</span>
            <span className="text-sm text-[color:var(--color-muted)]">{email}</span>
          </div>
        </div>
      </td>
      <td>{ROLE_LABELS[role]}</td>
      <td>
        {role === SECTION_EDITOR_ROLE ? (
          <div className="flex flex-wrap gap-1">
            {sections.map((section) => (
              <Tag key={section}>{SECTION_LABELS[section]}</Tag>
            ))}
          </div>
        ) : (
          <span className="text-sm text-[color:var(--color-muted)]">{USERS_PAGE_COPY.allSections}</span>
        )}
      </td>
      <td>
        <Tag color={USER_STATUS_TAG_COLORS[status]}>{USER_STATUS_LABELS[status]}</Tag>
      </td>
      <td>{formatLastSignIn(lastSignInAt, { now, timezone })}</td>
      <td className="w-6 text-[color:var(--color-muted)]">
        <ChevronRight size={CHEVRON_SIZE} />
      </td>
    </tr>
  );
};
