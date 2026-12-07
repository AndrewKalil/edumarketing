import { FormControlLabel, Switch } from "@kalortech/shared-components";
import { Spin } from "antd";

import { CardSection } from "~components";

import { REVIEW_CHANGES_COPY } from "./ReviewChanges.constants";
import type { ReviewChangesProps } from "./ReviewChanges.types";

// Step 2: what the rollover will do, counted by the server, each part untickable.
export const ReviewChanges = (props: ReviewChangesProps) => {
  const { values, currentYearLabel, preview, isLoading, onChange } = props;
  const { archiveStudents, archiveBookLists, copyTerms, makeCurrent } = values;
  const yearLabel = currentYearLabel ?? REVIEW_CHANGES_COPY.previousYear;

  return (
    <CardSection title={REVIEW_CHANGES_COPY.title} description={REVIEW_CHANGES_COPY.description}>
      {isLoading || preview === null ? <Spin aria-label={REVIEW_CHANGES_COPY.loading} /> : null}
      {preview ? (
        <>
          <FormControlLabel label={REVIEW_CHANGES_COPY.archiveStudents(preview.students, yearLabel)} name="archiveStudents" layout="vertical">
            <Switch id="archiveStudents" name="archiveStudents" value={archiveStudents} onChange={onChange} />
          </FormControlLabel>
          <FormControlLabel label={REVIEW_CHANGES_COPY.archiveBookLists(preview.bookLists)} name="archiveBookLists" layout="vertical">
            <Switch id="archiveBookLists" name="archiveBookLists" value={archiveBookLists} onChange={onChange} />
          </FormControlLabel>
          <FormControlLabel label={REVIEW_CHANGES_COPY.copyTerms(preview.terms)} name="copyTerms" layout="vertical">
            <Switch id="copyTerms" name="copyTerms" value={copyTerms} onChange={onChange} />
          </FormControlLabel>
          <FormControlLabel label={REVIEW_CHANGES_COPY.makeCurrent} name="makeCurrent" layout="vertical">
            <Switch id="makeCurrent" name="makeCurrent" value={makeCurrent} onChange={onChange} />
          </FormControlLabel>
          <p className="m-0 text-sm text-[color:var(--color-muted)]">{REVIEW_CHANGES_COPY.untouched}</p>
        </>
      ) : null}
    </CardSection>
  );
};
