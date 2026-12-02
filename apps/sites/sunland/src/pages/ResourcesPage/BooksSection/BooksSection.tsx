import { DownloadLink, EmptyNote, Section } from "~components";
import { BOOKS_COPY, RESOURCES_COPY } from "~constants/copy/resources";
import { useSchool } from "~providers";
import { getDocumentUrl } from "~services";
import ui from "~styles/ui.module.scss";
import { Band } from "~utils";

import { ResourcesSectionId } from "../ResourcesPage.constants";
import styles from "./BooksSection.module.scss";
import { getBookListLabel } from "./BooksSection.utils";
import type { BooksSectionProps } from "./BooksSection.types";

export const BooksSection = (props: BooksSectionProps) => {
  const { columns } = props;
  const { schoolYearLabel } = useSchool();
  const { heading, noteSuffix, emptyTitle, emptyTextPrefix, emptyTextSuffix } = BOOKS_COPY;
  const books = columns.flat();

  return (
    <Section band={Band.Grey} className={ui.split48} id={ResourcesSectionId.Books}>
      <div>
        <h2 className={ui.h2}>{heading}</h2>
        {books.length > 0 && (
          <p className={ui.muted}>{schoolYearLabel ? `${schoolYearLabel}, ${noteSuffix}` : noteSuffix}</p>
        )}
      </div>
      {books.length > 0 ? (
        <div className={styles.columns}>
          {columns.map((column) => (
            <ul className={ui.rows} key={column[0].id}>
              {column.map((document) => (
                <li key={document.id}>
                  <DownloadLink href={getDocumentUrl(document.filePath)} label={getBookListLabel(document, books)} />
                </li>
              ))}
            </ul>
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
