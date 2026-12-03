import { PersonCategory, PersonGender, PersonRole, getPersonDisplayName, getPersonTitle } from "@edumarketing/domain";
import type { PersonDivision } from "@edumarketing/domain";

import type { Person } from "~services";

import type { Division, DivisionParams, StaffParams } from "./AcademicsPage.types";

const getStaff = (params: StaffParams): Person[] =>
  params.people.filter(
    (person) =>
      person.category === PersonCategory.Staff && person.division === params.division && person.role === params.role,
  );

// "Senior mistress: Mrs. A. Name", worded for the person's gender.
const getSeniorLine = (person: Person | undefined): string | null => {
  if (!person) return null;
  const title = getPersonTitle({ role: person.role, gender: person.gender ?? PersonGender.Unspecified, displayTitle: null });
  return `${title}: ${getPersonDisplayName(person)}`;
};

// The grade group is read from the lead teacher's title: "Lead teacher, Grades 4 to 6".
const getGroupLead = (leads: Person[], group: string): string | null => {
  const person = leads.find((lead) => lead.displayTitle?.toLowerCase().includes(group.toLowerCase()));
  if (!person) return null;
  const [title] = getPersonTitle(person).split(",");
  return `${title.trim()}: ${getPersonDisplayName(person)}`;
};

export const getDivision = (params: DivisionParams): Division => {
  const { copy, division, people } = params;
  const [senior] = getStaff({ people, division, role: PersonRole.SeniorMaster });
  const leads = getStaff({ people, division, role: PersonRole.LeadTeacher });
  return {
    heading: copy.heading,
    body: copy.body,
    subline: [copy.range, getSeniorLine(senior)].filter(Boolean).join(" "),
    groups: copy.groups.map((label) => ({ label, lead: getGroupLead(leads, label) })),
  };
};
