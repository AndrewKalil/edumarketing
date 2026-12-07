import { UserRow } from "../UserRow";
import { USERS_PAGE_COPY } from "../UsersPage.constants";
import type { UsersTableProps } from "./UsersTable.types";

export const UsersTable = (props: UsersTableProps) => {
  const { users, now, timezone, onSelect } = props;
  const { columns } = USERS_PAGE_COPY;

  return (
    <table className="admin-table admin-table--clickable">
      <thead>
        <tr>
          <th scope="col">{columns.name}</th>
          <th scope="col">{columns.role}</th>
          <th scope="col">{columns.sections}</th>
          <th scope="col">{columns.status}</th>
          <th scope="col">{columns.lastSignIn}</th>
          <th scope="col" aria-label="Open" />
        </tr>
      </thead>
      <tbody>
        {users.map((user) => (
          <UserRow
            key={user.memberId ?? user.invitationId}
            user={user}
            now={now}
            timezone={timezone}
            onSelect={onSelect}
          />
        ))}
      </tbody>
    </table>
  );
};
