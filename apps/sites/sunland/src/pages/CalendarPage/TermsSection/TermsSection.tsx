import { EmptyNote, Section } from "~components";
import { TERMS_COPY } from "~constants/copy/calendar";
import { useSchool } from "~providers";
import ui from "~styles/ui.module.scss";

import { CalendarSectionId } from "../CalendarPage.constants";
import { TermsTable } from "../TermsTable";
import type { TermsSectionProps } from "./TermsSection.types";

export const TermsSection = (props: TermsSectionProps) => {
  const { terms } = props;
  const { schoolYearLabel } = useSchool();
  const { emptyPrefix, emptyFallbackYear, emptySuffix } = TERMS_COPY;

  return (
    <Section className={ui.split48} id={CalendarSectionId.Terms} isAfterHead>
      <div>
        <h2 className={ui.h2}>{TERMS_COPY.heading}</h2>
        {terms.length > 0 && <p className={ui.muted}>{TERMS_COPY.note}</p>}
      </div>
      {terms.length > 0 ? (
        <TermsTable terms={terms} />
      ) : (
        <EmptyNote text={`${emptyPrefix} ${schoolYearLabel ?? emptyFallbackYear} ${emptySuffix}`} title={TERMS_COPY.heading} />
      )}
    </Section>
  );
};
