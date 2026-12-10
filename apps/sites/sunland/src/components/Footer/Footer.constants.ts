import { AppRoute } from "~constants";

export const getSchoolLinks = (athleticsLabel: string) => [
  { label: "About us", to: AppRoute.About },
  { label: "Academics", to: AppRoute.Academics },
  { label: "Admissions", to: AppRoute.Admissions },
  { label: athleticsLabel, to: AppRoute.Athletics },
];

export const getParentLinks = (hasBookLists: boolean) => [
  { label: "Calendar", to: AppRoute.Calendar },
  { label: "Uniforms", to: `${AppRoute.Resources}#uniforms` },
  ...(hasBookLists ? [{ label: "Book lists", to: `${AppRoute.Resources}#books` }] : []),
  { label: "Lunch menu", to: `${AppRoute.Resources}#lunch` },
];

export const CONTACT_LINKS = [
  { label: "Contact us", to: AppRoute.Contact },
  { label: "Visit the school", to: AppRoute.Contact },
];
