import type {
  BuildMyAccessParams,
  Membership,
  MembershipRow,
  MyAccess,
  SchoolAccess,
} from "./memberships.types";

const toMembership = (
  row: MembershipRow | undefined,
  isPlatformAdmin: boolean,
): Membership => ({
  role: row?.role ?? null,
  sections: row?.memberSections.map((memberSection) => memberSection.section) ?? [],
  isActive: true,
  isPlatformAdmin,
});

const compareByName = (first: SchoolAccess, second: SchoolAccess): number =>
  first.school.name.localeCompare(second.school.name);

export const buildMyAccess = (params: BuildMyAccessParams): MyAccess => {
  const { rows, isPlatformAdmin, allSchools } = params;
  const activeRows = rows.filter((row) => row.isActive);

  // A platform admin reaches every school, inactive ones included (they are labelled in the UI).
  const platformAccesses = allSchools.map((school) => ({
    school,
    membership: toMembership(
      activeRows.find((row) => row.schools?.id === school.id),
      true,
    ),
  }));

  // Everyone else reaches only the active schools they hold an active membership in.
  const memberAccesses = activeRows.flatMap((row) =>
    row.schools?.isActive
      ? [{ school: row.schools, membership: toMembership(row, false) }]
      : [],
  );

  return {
    schoolAccesses: (isPlatformAdmin ? platformAccesses : memberAccesses).sort(
      compareByName,
    ),
    isPlatformAdmin,
    hasDeactivatedMembership:
      !isPlatformAdmin && rows.length > 0 && activeRows.length === 0,
  };
};
