# Ticket 05 — Technical implementation

## Constants (`people.constants.ts`)
```ts
export const PERSON_TITLE_TABLE: Record<PersonRole, TitleSet> = {
  [PersonRole.SeniorMaster]:      { female: "Senior mistress",   male: "Senior master",    unspecified: "Senior teacher" },
  [PersonRole.HeadPrefect]:       { female: "Head girl",         male: "Head boy",         unspecified: "Head prefect" },
  [PersonRole.DeputyHeadPrefect]: { female: "Deputy head girl",  male: "Deputy head boy",  unspecified: "Deputy head prefect" },
  [PersonRole.Prefect]:           { female: "Prefect",           male: "Prefect",          unspecified: "Prefect" },
  [PersonRole.Principal]:         { female: "Principal",         male: "Principal",        unspecified: "Principal" },
  [PersonRole.VicePrincipal]:     { female: "Vice principal",    male: "Vice principal",   unspecified: "Vice principal" },
  [PersonRole.LeadTeacher]:       { female: "Lead teacher",      male: "Lead teacher",     unspecified: "Lead teacher" },
  [PersonRole.Teacher]:           { female: "Teacher",           male: "Teacher",          unspecified: "Teacher" },
  [PersonRole.Coach]:             { female: "Coach",             male: "Coach",            unspecified: "Coach" },
  [PersonRole.Office]:            { female: "Office",            male: "Office",           unspecified: "Office" },
  [PersonRole.Other]:             { female: "Staff",             male: "Staff",            unspecified: "Staff" },
};
```
(Confirm the exact wording of `Office` and `Other` against the design; the handoff lists them without gendered variants.)

## Functions
```ts
export const getPersonTitle = (person: Pick<Person, "role" | "gender" | "displayTitle">): string => {
  const override = person.displayTitle?.trim();
  return override ? override : PERSON_TITLE_TABLE[person.role][person.gender];
};

export const getPersonDisplayName = (person: Pick<Person, "honorific" | "fullName">): string =>
  [person.honorific?.trim(), person.fullName.trim()].filter(Boolean).join(" ");
```

## Tests
- Table-driven over every `(role, gender)`: result equals the table; every role has all three genders (`it.each(Object.values(PersonRole))`)
- Override wins; blank/whitespace override is ignored
- `getPersonDisplayName`: with and without honorific, extra spaces trimmed
- Type test: removing a role row from the table fails compilation
