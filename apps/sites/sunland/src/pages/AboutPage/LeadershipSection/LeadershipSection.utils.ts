import { LEADERSHIP_COPY } from "~constants/copy/about";

export const getLeadershipLede = (schoolYearLabel: string | null): string =>
  schoolYearLabel
    ? `${LEADERSHIP_COPY.lede} ${LEADERSHIP_COPY.ledeYear} ${schoolYearLabel}.`
    : `${LEADERSHIP_COPY.lede}.`;
