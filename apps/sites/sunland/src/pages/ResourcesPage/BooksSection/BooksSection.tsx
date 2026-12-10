import { EmptyNote, Section } from "~components";
import { BOOKS_COPY, RESOURCES_COPY } from "~constants/copy/resources";
import { useSchool } from "~providers";
import ui from "~styles/ui.module.scss";
import { Band } from "~utils";

import { ResourcesSectionId } from "../ResourcesPage.constants";
import { BookGradeChip } from "./BookGradeChip";
import { BooksDownload } from "./BooksDownload";
import styles from "./BooksSection.module.scss";
import { GradeBooks } from "./GradeBooks";
import { useBooksPdfDownload, useGradeSelection } from "./hooks";
import type { BooksSectionProps } from "./BooksSection.types";

export const BooksSection = (props: BooksSectionProps) => {
  const { grades } = props;
  const { schoolYearLabel } = useSchool();
  const { selectedIds, shownGrades, onToggleGradeHandler } = useGradeSelection(grades);
  const { isBusy, hasFailed, onDownloadHandler } = useBooksPdfDownload(shownGrades);
  const { heading, noteSuffix, allGrades, filtersLabel, emptyTitle, emptyTextPrefix, emptyTextSuffix } = BOOKS_COPY;

  return (
    <Section band={Band.Grey} className={ui.split48} id={ResourcesSectionId.Books}>
      <div>
        <h2 className={ui.h2}>{heading}</h2>
        {grades.length > 0 && (
          <p className={ui.muted}>{schoolYearLabel ? `${schoolYearLabel}, ${noteSuffix}` : noteSuffix}</p>
        )}
      </div>
      {grades.length > 0 ? (
        <div>
          {grades.length > 1 && (
            <nav aria-label={filtersLabel}>
              <ul className={styles.chips}>
                <BookGradeChip
                  gradeId={null}
                  isActive={selectedIds.length === 0}
                  label={allGrades}
                  onSelect={onToggleGradeHandler}
                />
                {grades.map(({ grade }) => (
                  <BookGradeChip
                    gradeId={grade.id}
                    isActive={selectedIds.includes(grade.id)}
                    key={grade.id}
                    label={grade.title}
                    onSelect={onToggleGradeHandler}
                  />
                ))}
              </ul>
            </nav>
          )}
          <BooksDownload hasFailed={hasFailed} isBusy={isBusy} onDownload={onDownloadHandler} />
          {grades.map((bookGrade) => (
            <GradeBooks
              bookGrade={bookGrade}
              isHidden={!shownGrades.includes(bookGrade)}
              key={bookGrade.grade.id}
            />
          ))}
        </div>
      ) : (
        <EmptyNote
          isOnTint
          text={`${emptyTextPrefix} ${schoolYearLabel ?? RESOURCES_COPY.fallbackYear} ${emptyTextSuffix}`}
          title={emptyTitle}
        />
      )}
    </Section>
  );
};
