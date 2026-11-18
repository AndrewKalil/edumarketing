import type { ReactNode } from "react";
import type { Session, User } from "@supabase/supabase-js";

export interface AuthContextValue {
  session: Session | null;
  user: User | null;
  isLoading: boolean;
  isSessionExpired: boolean;
  onSignOutHandler: () => Promise<void>;
  onDeactivatedHandler: () => Promise<void>;
}

export interface AuthProviderProps {
  children: ReactNode;
}
