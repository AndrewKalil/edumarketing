import { LEADERSHIP_COPY } from "~constants/copy/about";

export const getLeadershipLede = (schoolYearLabel: string | null): string =>
  schoolYearLabel
    ? `${LEADERSHIP_COPY.lede} ${LEADERSHIP_COPY.ledeYear} ${schoolYearLabel}.`
    : `${LEADERSHIP_COPY.lede}.`;

// "With A", "With A and B", "With A, B and C".
export const getAlsoLeadsText = (names: string[]): string => {
  const last = names.at(-1) ?? "";
  const list = names.length > 1 ? `${names.slice(0, -1).join(", ")} ${LEADERSHIP_COPY.and} ${last}` : last;
  return `${LEADERSHIP_COPY.withPrefix} ${list}`;
};
