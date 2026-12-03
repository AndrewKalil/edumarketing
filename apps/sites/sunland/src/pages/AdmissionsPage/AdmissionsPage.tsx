import { PageHead, Section } from "~components";
import { ADMISSIONS_COPY } from "~constants/copy/admissions";
import { useSchool } from "~providers";
import ui from "~styles/ui.module.scss";
import { Band } from "~utils";

import { useAdmissionsPage } from "./AdmissionsPage.hooks";
import { getAdmissionsLede } from "./AdmissionsPage.utils";
import { ApplySection } from "./ApplySection";
import { BringList } from "./BringList";
import { FeesTable } from "./FeesTable";
import { HeadActions } from "./HeadActions";
import { QuestionsSection } from "./QuestionsSection";

export const AdmissionsPage = () => {
  const { steps, dates, fees, requiredDocuments, applicationForm } = useAdmissionsPage();
  const { admissionsYearLabel } = useSchool();

  return (
    <>
      <PageHead
        aside={<HeadActions form={applicationForm} />}
        current={ADMISSIONS_COPY.title}
        lede={getAdmissionsLede(admissionsYearLabel)}
        title={ADMISSIONS_COPY.title}
      />
      <ApplySection dates={dates} steps={steps} />
      {(requiredDocuments.length > 0 || fees.length > 0) && (
        <Section band={Band.Grey} className={requiredDocuments.length > 0 ? ui.grid2 : ui.measure}>
          {requiredDocuments.length > 0 && <BringList documents={requiredDocuments} />}
          <FeesTable fees={fees} />
        </Section>
      )}
      <QuestionsSection />
    </>
  );
};
