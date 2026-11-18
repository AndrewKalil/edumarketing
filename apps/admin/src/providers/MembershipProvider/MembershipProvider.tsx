import { useCallback, useEffect, useMemo, useRef } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { message } from "antd";
import { useLocation } from "react-router-dom";

import {
  ACCESS_COPY,
  MEMBERSHIPS_QUERY_KEYS,
  SECTION_LABELS,
} from "~services";
import type { SectionKey } from "~services";

import { MembershipContext } from "./MembershipProvider.constants";
import type { MembershipProviderProps } from "./MembershipProvider.types";

export const MembershipProvider = (props: MembershipProviderProps) => {
  const { membership, children } = props;
  const { pathname } = useLocation();
  const queryClient = useQueryClient();
  const isFirstRenderRef = useRef(true);

  // Roles can change while someone is signed in: re-fetch access on every navigation.
  useEffect(() => {
    if (isFirstRenderRef.current) {
      isFirstRenderRef.current = false;
      return;
    }
    void queryClient.invalidateQueries({ queryKey: MEMBERSHIPS_QUERY_KEYS.all });
  }, [pathname, queryClient]);

  const onAuthorizationFailedHandler = useCallback(
    (section: SectionKey) => {
      void queryClient.invalidateQueries({ queryKey: MEMBERSHIPS_QUERY_KEYS.all });
      void message.error(ACCESS_COPY.noLongerHasAccess(SECTION_LABELS[section]));
    },
    [queryClient],
  );

  const value = useMemo(
    () => ({ membership, onAuthorizationFailedHandler }),
    [membership, onAuthorizationFailedHandler],
  );

  return <MembershipContext.Provider value={value}>{children}</MembershipContext.Provider>;
};
