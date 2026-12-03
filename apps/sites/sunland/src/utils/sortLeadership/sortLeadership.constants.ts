import { PersonRole } from "@edumarketing/domain";

export const MAX_STUDENT_LEADERS = 8;

// Who the About page lists, in the order it lists them.
export const LEADERSHIP_ROLES: PersonRole[] = [
  PersonRole.Principal,
  PersonRole.VicePrincipal,
  PersonRole.SeniorMaster,
  PersonRole.LeadTeacher,
];
