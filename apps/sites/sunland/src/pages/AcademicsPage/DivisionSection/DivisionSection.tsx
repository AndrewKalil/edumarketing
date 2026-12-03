import cn from "classnames";

import { Photo, PhotoRatio, Section } from "~components";
import ui from "~styles/ui.module.scss";

import styles from "./DivisionSection.module.scss";
import type { DivisionSectionProps } from "./DivisionSection.types";

// One half of the school. Without a photo the text takes the full width at a readable measure.
export const DivisionSection = (props: DivisionSectionProps) => {
  const { id, band, division, photo, isAfterHead } = props;
  const { heading, subline, body, groups } = division;

  return (
    <Section band={band} className={cn(photo && ui.split57)} id={id} isAfterHead={isAfterHead}>
      {photo && (
        <Photo
          alt={photo.alt}
          caption={photo.caption}
          position={photo.position}
          ratio={PhotoRatio.Wide}
          sizes="(max-width: 960px) 100vw, 480px"
          src={photo.src}
        />
      )}
      <div className={cn(!photo && ui.measure)}>
        <h2 className={ui.h2}>{heading}</h2>
        <p className={ui.muted}>{subline}</p>
        <p>{body}</p>
        <ul className={cn(ui.rows, styles.groups)}>
          {groups.map((group) => (
            <li className={styles.group} key={group.label}>
              <b>{group.label}</b>
              {group.lead && <span>{group.lead}</span>}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
};
