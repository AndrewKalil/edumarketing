import cn from "classnames";

import { Photo, PhotoRatio, Section } from "~components";
import ui from "~styles/ui.module.scss";

import { GradeList } from "../GradeList";
import styles from "./DivisionSection.module.scss";
import type { DivisionSectionProps } from "./DivisionSection.types";

// One top-level division. Subdivisions sit side by side; without a photo the text keeps a readable measure.
export const DivisionSection = (props: DivisionSectionProps) => {
  const { section, photo, isAfterHead, isReversed } = props;
  const { anchor, band, division, subline, columns } = section;
  const isSplit = columns.length > 1;

  return (
    <Section band={band} className={cn(photo && (isReversed ? ui.split75 : ui.split57))} id={anchor} isAfterHead={isAfterHead}>
      {photo && (
        <div className={cn(isReversed && styles.photoReversed)}>
          <Photo
            alt={photo.alt}
            position={photo.position}
            ratio={PhotoRatio.Wide}
            sizes="(max-width: 960px) 100vw, 480px"
            src={photo.src}
            srcSet={photo.srcSet}
          />
        </div>
      )}
      <div className={cn(!photo && !isSplit && ui.measure)}>
        <h2 className={ui.h2}>{division.name}</h2>
        {subline && <p className={ui.muted}>{subline}</p>}
        {division.description && <p className={cn(!photo && isSplit && ui.measure)}>{division.description}</p>}
        <div className={cn(styles.columns, isSplit && styles.split)}>
          {columns.map((column) => (
            <div key={column.id}>
              {column.name && <h3 className={styles.columnName}>{column.name}</h3>}
              {column.leaderLine && <p className={cn(ui.muted, styles.leader)}>{column.leaderLine}</p>}
              <GradeList grades={column.grades} />
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};
