import { EmptyNote, Section } from "~components";
import { BOOKS_COPY, RESOURCES_COPY } from "~constants/copy/resources";
import { useSchool } from "~providers";
import ui from "~styles/ui.module.scss";
import { Band } from "~utils";

import { ResourcesSectionId } from "../ResourcesPage.constants";
import { BookGradeChip } from "./BookGradeChip";
import { ALL_GRADES_VALUE } from "./BooksSection.constants";
import { useBooksSection } from "./BooksSection.hooks";
import styles from "./BooksSection.module.scss";
import { GradeBooks } from "./GradeBooks";
import type { BooksSectionProps } from "./BooksSection.types";

export const BooksSection = (props: BooksSectionProps) => {
  const { grades } = props;
  const { schoolYearLabel } = useSchool();
  const { selectedGrade, onSelectGradeHandler } = useBooksSection();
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
                  gradeId={ALL_GRADES_VALUE}
                  isActive={selectedGrade === ALL_GRADES_VALUE}
                  label={allGrades}
                  onSelect={onSelectGradeHandler}
                />
                {grades.map(({ grade }) => (
                  <BookGradeChip
                    gradeId={grade.id}
                    isActive={selectedGrade === grade.id}
                    key={grade.id}
                    label={grade.title}
                    onSelect={onSelectGradeHandler}
                  />
                ))}
              </ul>
            </nav>
          )}
          {grades.map((bookGrade) => (
            <GradeBooks
              bookGrade={bookGrade}
              isHidden={selectedGrade !== ALL_GRADES_VALUE && selectedGrade !== bookGrade.grade.id}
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
