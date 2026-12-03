import { BRING_COPY } from "~constants/copy/admissions";
import ui from "~styles/ui.module.scss";

import styles from "./BringList.module.scss";
import type { BringListProps } from "./BringList.types";

export const BringList = (props: BringListProps) => {
  const { documents } = props;

  return (
    <div>
      <h2 className={ui.h2}>{BRING_COPY.heading}</h2>
      <ul className={ui.rows}>
        {documents.map((document) => (
          <li key={document.id}>
            {document.label}
            {document.note && <span className={styles.note}>{document.note}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
};
