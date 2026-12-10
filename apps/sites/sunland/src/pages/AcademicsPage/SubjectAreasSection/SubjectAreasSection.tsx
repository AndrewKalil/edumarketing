import { Link } from "react-router-dom";

import { Section } from "~components";
import { AppRoute } from "~constants";
import { SUBJECT_AREAS_COPY } from "~constants/copy/academics";
import ui from "~styles/ui.module.scss";

import { SubjectTile } from "../SubjectTile";
import styles from "./SubjectAreasSection.module.scss";
import type { SubjectAreasSectionProps } from "./SubjectAreasSection.types";

// What is taught, as tiles. Each tile opens the Courses page on that subject; with none, the section is hidden.
export const SubjectAreasSection = (props: SubjectAreasSectionProps) => {
  const { subjectAreas, band } = props;

  if (subjectAreas.length === 0) return null;

  return (
    <Section band={band}>
      <h2 className={ui.h2}>{SUBJECT_AREAS_COPY.heading}</h2>
      <p className={ui.muted}>{SUBJECT_AREAS_COPY.lede}</p>
      <p>
        <Link className={ui.more} to={AppRoute.Courses}>
          {SUBJECT_AREAS_COPY.seeAll}
        </Link>
      </p>
      <ul className={styles.tiles}>
        {subjectAreas.map((subjectArea) => (
          <li key={subjectArea.category.id}>
            <SubjectTile subjectArea={subjectArea} />
          </li>
        ))}
      </ul>
    </Section>
  );
};
