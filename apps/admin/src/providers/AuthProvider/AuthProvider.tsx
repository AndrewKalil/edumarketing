import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import type { Session } from "@supabase/supabase-js";

import { AppRoute, LoginReason, REASON_PARAM } from "~constants";
import { supabase } from "~integrations/supabase";
import { getSession, signOut, signOutEverywhere } from "~services";

import { AuthContext } from "./AuthProvider.constants";
import type { AuthProviderProps } from "./AuthProvider.types";

export const AuthProvider = (props: AuthProviderProps) => {
  const { children } = props;
  const navigate = useNavigate();
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSessionExpired, setIsSessionExpired] = useState(false);
  const wasSignedInRef = useRef(false);
  const isIntentionalSignOutRef = useRef(false);

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((event, nextSession) => {
      if (event === "SIGNED_OUT") {
        const isUnexpected =
          wasSignedInRef.current && !isIntentionalSignOutRef.current;
        setIsSessionExpired(isUnexpected);
        wasSignedInRef.current = false;
        isIntentionalSignOutRef.current = false;
      } else if (nextSession) {
        wasSignedInRef.current = true;
        setIsSessionExpired(false);
      }
      setSession(nextSession);
      setIsLoading(false);
    });

    getSession()
      .then((initialSession) => {
        wasSignedInRef.current = initialSession !== null;
        setSession((current) => current ?? initialSession);
      })
      .catch(() => undefined)
      .finally(() => setIsLoading(false));

    return () => data.subscription.unsubscribe();
  }, []);

  const endSession = useCallback(async (isEverywhere = false) => {
    isIntentionalSignOutRef.current = true;
    try {
      await (isEverywhere ? signOutEverywhere() : signOut());
    } catch {
      // The session may already be revoked server-side; clear it locally.
      await supabase.auth.signOut({ scope: "local" });
    }
    setSession(null);
    setIsSessionExpired(false);
  }, []);

  const onSignOutHandler = useCallback(async () => {
    await endSession();
    navigate(AppRoute.Login, { replace: true });
  }, [endSession, navigate]);

  const onSignOutEverywhereHandler = useCallback(async () => {
    await endSession(true);
    navigate(AppRoute.Login, { replace: true });
  }, [endSession, navigate]);

  const onDeactivatedHandler = useCallback(async () => {
    await endSession();
    navigate(`${AppRoute.Login}?${REASON_PARAM}=${LoginReason.Deactivated}`, {
      replace: true,
    });
  }, [endSession, navigate]);

  const value = useMemo(
    () => ({
      session,
      user: session?.user ?? null,
      isLoading,
      isSessionExpired,
      onSignOutHandler,
      onSignOutEverywhereHandler,
      onDeactivatedHandler,
    }),
    [session, isLoading, isSessionExpired, onSignOutHandler, onSignOutEverywhereHandler, onDeactivatedHandler],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
