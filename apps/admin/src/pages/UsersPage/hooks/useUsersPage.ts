import { useCallback, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { message } from "antd";

import { useCurrentSchool } from "~hooks";
import { useSession } from "~providers";
import { listSchoolUsers, USERS_QUERY_KEYS } from "~services";
import type { SchoolUser } from "~services";

import { countActiveAdmins } from "../UsersPage.utils";
import { useUserMutations } from "./useUserMutations";

export const useUsersPage = () => {
  const { school } = useCurrentSchool();
  const { user: currentUser } = useSession();
  const schoolId = school?.id;
  const [isInviteOpen, setIsInviteOpen] = useState(false);
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const mutations = useUserMutations();

  const { data: users, isLoading, isError } = useQuery({
    queryKey: USERS_QUERY_KEYS.list(schoolId),
    queryFn: () => listSchoolUsers(schoolId ?? ""),
    enabled: Boolean(schoolId),
    refetchOnWindowFocus: false,
  });

  const rows = useMemo(() => users ?? [], [users]);
  const activeAdminCount = useMemo(() => countActiveAdmins(rows), [rows]);
  const selectedUser = useMemo(
    () => rows.find((row) => (row.memberId ?? row.invitationId) === selectedKey) ?? null,
    [rows, selectedKey],
  );
  // The "it's just you" empty state: nobody but the signed-in person is on the list.
  const isAlone = rows.length <= 1 && rows.every((row) => row.userId === currentUser?.id);

  const onInviteOpenHandler = useCallback(() => setIsInviteOpen(true), []);
  const onInviteCloseHandler = useCallback(() => setIsInviteOpen(false), []);
  const onSelectHandler = useCallback(
    (user: SchoolUser) => setSelectedKey(user.memberId ?? user.invitationId),
    [],
  );
  const onPanelCloseHandler = useCallback(() => setSelectedKey(null), []);

  const { inviteAsync } = mutations;
  const onResendHandler = useCallback(
    (user: SchoolUser) =>
      schoolId
        ? inviteAsync({
            schoolId,
            email: user.email,
            fullName: user.fullName ?? undefined,
            role: user.role,
            sections: user.sections,
            resend: true,
          }).catch((error: Error) => void message.error(error.message))
        : undefined,
    [inviteAsync, schoolId],
  );

  return {
    schoolId,
    timezone: school?.timezone ?? "UTC",
    currentUserId: currentUser?.id,
    users: rows,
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
  };
};
