import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import type { SchoolDetails, SchoolProfile } from "@edumarketing/domain";

import { useOverlayRows } from "~providers";
import { SCHOOL_PROFILES_TABLE, SCHOOL_PROFILE_QUERY_KEYS, getSchoolProfile } from "~services";

import { useCurrentSchool } from "../useCurrentSchool";
import type { AthleticsSettings, PortalSettings, UseSchoolDetailsResult } from "./useSchoolDetails.types";

// The school's profile as I see it: the live row plus my draft.
export const useSchoolDetails = (): UseSchoolDetailsResult => {
  const { school } = useCurrentSchool();
  const schoolId = school?.id ?? "";

  const { data: liveProfile, isLoading } = useQuery({
    queryKey: SCHOOL_PROFILE_QUERY_KEYS.bySchool(schoolId),
    queryFn: () => getSchoolProfile(schoolId),
    enabled: schoolId !== "",
    refetchOnWindowFocus: false,
  });

  const liveProfiles = useMemo(() => (liveProfile ? [liveProfile] : []), [liveProfile]);
  const rows = useOverlayRows<SchoolProfile>({
    liveRows: liveProfiles,
    tableName: SCHOOL_PROFILES_TABLE,
    keyField: "schoolId",
  });
  const profile = rows[0]?.row ?? null;

  const phone = profile?.phone ?? null;
  const email = profile?.email ?? null;
  const officeHours = profile?.officeHours ?? null;
  const address = profile?.address ?? null;
  const bankName = profile?.bankName ?? null;
  const bankCode = profile?.bankCode ?? null;
  const bankBranch = profile?.bankBranch ?? null;
  const bankBranchCode = profile?.bankBranchCode ?? null;
  const bankAccountName = profile?.bankAccountName ?? null;
  const bankAccountNumber = profile?.bankAccountNumber ?? null;
  const businessOfficeHours = profile?.businessOfficeHours ?? null;
  const businessOfficeEmail = profile?.businessOfficeEmail ?? null;
  const details = useMemo<SchoolDetails>(
    () => ({
      phone,
      email,
      officeHours,
      address,
      bankName,
      bankCode,
      bankBranch,
      bankBranchCode,
      bankAccountName,
      bankAccountNumber,
      businessOfficeHours,
      businessOfficeEmail,
    }),
    [
      phone,
      email,
      officeHours,
      address,
      bankName,
      bankCode,
      bankBranch,
      bankBranchCode,
      bankAccountName,
      bankAccountNumber,
      businessOfficeHours,
      businessOfficeEmail,
    ],
  );

  const showRequirements = profile?.showAthleticsRequirements ?? false;
  const requirementsMd = profile?.athleticsRequirementsMd ?? null;
  const athletics = useMemo<AthleticsSettings>(() => ({ showRequirements, requirementsMd }), [showRequirements, requirementsMd]);

  const parentPortalUrl = profile?.parentPortalUrl ?? null;
  const teacherPortalUrl = profile?.teacherPortalUrl ?? null;
  const portals = useMemo<PortalSettings>(() => ({ parentPortalUrl, teacherPortalUrl }), [parentPortalUrl, teacherPortalUrl]);

  return { schoolId, profile, details, athletics, portals, isLoading };
};
