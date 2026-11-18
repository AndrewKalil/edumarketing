import { executeQuery } from "@kalortech/shared-logic";

import { supabase } from "~integrations/supabase";
import { getAllSchools } from "~services";

import { MEMBERSHIPS_TABLE } from "./memberships.constants";
import { buildMyAccess } from "./memberships.utils";
import type { MembershipRow, MyAccess } from "./memberships.types";

// Inactive rows are fetched on purpose: "all my memberships are off" means
// "deactivated", whereas "no rows at all" means "never invited".
export const getMyMembershipRows = (userId: string): Promise<MembershipRow[]> =>
  executeQuery<MembershipRow[]>(
    supabase
      .from(MEMBERSHIPS_TABLE)
      .select(
        "id, role, is_active, schools(id, slug, name, short_name, is_active), member_sections(section)",
      )
      .eq("user_id", userId),
  );

export const getIsPlatformAdmin = (): Promise<boolean> =>
  executeQuery<boolean>(supabase.rpc("is_platform_admin"), { camelize: false });

// The single place that merges memberships, platform-admin status and the school list.
export const getMyAccess = async (userId: string): Promise<MyAccess> => {
  const [rows, isPlatformAdmin] = await Promise.all([
    getMyMembershipRows(userId),
    getIsPlatformAdmin(),
  ]);
  const allSchools = isPlatformAdmin ? await getAllSchools() : [];
  return buildMyAccess({ rows, isPlatformAdmin, allSchools });
};
