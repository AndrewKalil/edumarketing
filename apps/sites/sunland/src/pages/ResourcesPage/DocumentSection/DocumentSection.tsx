import { DownloadLink, Section } from "~components";
import { getDocumentUrl } from "~services";
import ui from "~styles/ui.module.scss";

import type { DocumentSectionProps } from "./DocumentSection.types";

export const DocumentSection = (props: DocumentSectionProps) => {
  const { section } = props;
  const { id, title, description, documents } = section;

  return (
    <Section className={ui.split48} id={id}>
      <div>
        <h2 className={ui.h2}>{title}</h2>
        <p className={ui.muted}>{description}</p>
      </div>
      <ul className={ui.rows}>
        {documents.map((document) => (
          <li key={document.id}>
            <DownloadLink href={getDocumentUrl(document.filePath)} label={document.name} />
          </li>
        ))}
      </ul>
    </Section>
  );
};
