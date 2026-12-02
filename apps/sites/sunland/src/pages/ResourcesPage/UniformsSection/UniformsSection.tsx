import cn from "classnames";
import { Link } from "react-router-dom";

import { DownloadLink, EmptyNote, Section } from "~components";
import { RESOURCES_COPY, UNIFORMS_COPY } from "~constants/copy/resources";
import { useSchool } from "~providers";
import { getDocumentUrl } from "~services";
import ui from "~styles/ui.module.scss";

import { ResourcesSectionId } from "../ResourcesPage.constants";
import { UniformGroupBlock } from "../UniformGroupBlock";
import styles from "./UniformsSection.module.scss";
import type { UniformsSectionProps } from "./UniformsSection.types";

export const UniformsSection = (props: UniformsSectionProps) => {
  const { groups, guide } = props;
  const { schoolYearLabel } = useSchool();
  const { heading, headingYearJoiner, note, emptyTitle, emptyTextPrefix, emptyTextSuffix, contact } = UNIFORMS_COPY;
  const year = schoolYearLabel ?? RESOURCES_COPY.fallbackYear;

  return (
    <Section id={ResourcesSectionId.Uniforms} isAfterHead>
      <div className={ui.split48Head}>
        <h2 className={cn(ui.h2, styles.heading)}>
          {schoolYearLabel ? `${heading} ${headingYearJoiner} ${schoolYearLabel}` : heading}
        </h2>
        {groups.length > 0 && <p className={cn(ui.muted, styles.note)}>{note}</p>}
      </div>
      {groups.map((group) => (
        <UniformGroupBlock group={group} key={group.id} />
      ))}
      {groups.length === 0 && (
        <EmptyNote text={`${emptyTextPrefix} ${year} ${emptyTextSuffix}`} title={emptyTitle}>
          <Link className={ui.more} to={contact.to}>
            {contact.label}
          </Link>
        </EmptyNote>
      )}
      <div className={styles.closing}>
        {groups.length > 0 && <p className={styles.note}>{UNIFORMS_COPY.supplierNote}</p>}
        {guide && (
          <p className={styles.note}>
            <DownloadLink href={getDocumentUrl(guide.filePath)} label={UNIFORMS_COPY.guide} />
          </p>
        )}
      </div>
    </Section>
  );
};
