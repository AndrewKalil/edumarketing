import cn from "classnames";

import { EmptyNote, Section } from "~components";
import { STEPS_COPY } from "~constants/copy/admissions";
import { useSchool } from "~providers";
import ui from "~styles/ui.module.scss";

import { KeyDates } from "../KeyDates";
import { Steps } from "../Steps";
import styles from "./ApplySection.module.scss";
import { getNoStepsText } from "./ApplySection.utils";
import type { ApplySectionProps } from "./ApplySection.types";

export const ApplySection = (props: ApplySectionProps) => {
  const { steps, dates } = props;
  const { phone, admissionsYearLabel } = useSchool();

  return (
    <Section isAfterHead className={cn(dates.length > 0 && styles.split)}>
      <div>
        <h2 className={ui.h2}>{STEPS_COPY.heading}</h2>
        {steps.length > 0 ? (
          <Steps steps={steps} />
        ) : (
          <EmptyNote text={getNoStepsText(phone)} title={STEPS_COPY.emptyTitle} />
        )}
      </div>
      {dates.length > 0 && <KeyDates dates={dates} yearLabel={admissionsYearLabel} />}
    </Section>
  );
};
