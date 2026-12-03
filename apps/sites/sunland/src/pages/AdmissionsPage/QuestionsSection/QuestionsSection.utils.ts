import { QUESTIONS_COPY } from "~constants/copy/admissions";

import type { QuestionsContact } from "./QuestionsSection.types";

// Only the details the school has saved are offered.
export const getQuestionsText = (contact: QuestionsContact): string => {
  const { phone, email } = contact;
  if (phone && email) return `${QUESTIONS_COPY.call} ${phone} ${QUESTIONS_COPY.or} ${QUESTIONS_COPY.email} ${email}.`;
  if (phone) return `${QUESTIONS_COPY.call} ${phone}.`;
  if (email) return `${QUESTIONS_COPY.emailOnly} ${email}.`;
  return QUESTIONS_COPY.form;
};
