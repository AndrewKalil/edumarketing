import { Empty, Result } from "antd";

import { ListPage, AddButton, PageLoader } from "~components";
import { useSetPageTitle } from "~hooks";

import { useUsersPage } from "./hooks";
import { InviteDialog } from "./InviteDialog";
import { UserPanel } from "./UserPanel";
import { USERS_PAGE_COPY } from "./UsersPage.constants";
import { getUserRowActions } from "./UsersPage.utils";
import { UsersTable } from "./UsersTable";


// Who can do what. Invite, change role and sections, turn accounts off and on, resend invitations.
// Users are not drafts: every change here applies immediately (it is security, not content).
export const UsersPage = () => {
  useSetPageTitle(USERS_PAGE_COPY.title);
  const {
    schoolId,
    timezone,
    currentUserId,
    users,
    isLoading,
    isError,
    isAlone,
    activeAdminCount,
    isInviteOpen,
    selectedUser,
    mutations,
    onInviteOpenHandler,
    onInviteCloseHandler,
    onSelectHandler,
    onPanelCloseHandler,
    onResendHandler,
  } = useUsersPage();
  const { inviteAsync, updateAccess, turnOff, turnOn, isBusy } = mutations;

  if (isLoading) return <PageLoader label={USERS_PAGE_COPY.loading} />;

  const selectedActions = selectedUser
    ? getUserRowActions({ user: selectedUser, currentUserId, activeAdminCount })
    : null;

  return (
    <ListPage
      variant="sheet"
      count={users.length}
      primaryAction={
        <AddButton label={USERS_PAGE_COPY.invite} onClick={onInviteOpenHandler} />
      }
    >
      {isError && <Result status="error" title={USERS_PAGE_COPY.loadFailed} />}
      <UsersTable users={users} now={new Date()} timezone={timezone} onSelect={onSelectHandler} />
      {isAlone && <Empty description={`${USERS_PAGE_COPY.emptyTitle}. ${USERS_PAGE_COPY.emptyBody}`} />}
      <InviteDialog isOpen={isInviteOpen} schoolId={schoolId} onInvite={inviteAsync} onClose={onInviteCloseHandler} />
      <UserPanel
        user={selectedUser}
        actions={selectedActions}
        isBusy={isBusy}
        onClose={onPanelCloseHandler}
        onUpdateAccess={updateAccess}
        onTurnOff={turnOff}
        onTurnOn={turnOn}
        onResend={onResendHandler}
      />
    </ListPage>
  );
};
