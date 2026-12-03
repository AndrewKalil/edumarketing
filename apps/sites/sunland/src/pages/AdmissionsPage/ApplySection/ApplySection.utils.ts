import { STEPS_COPY } from "~constants/copy/admissions";

export const getNoStepsText = (phone: string | null): string =>
  phone ? `${STEPS_COPY.emptyWithPhonePrefix} ${phone} ${STEPS_COPY.emptyWithPhoneSuffix}` : STEPS_COPY.emptyText;
