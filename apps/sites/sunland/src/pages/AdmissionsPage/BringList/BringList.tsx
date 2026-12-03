import { BRING_COPY } from "~constants/copy/admissions";
import { useDetailText } from "~hooks";
import ui from "~styles/ui.module.scss";

import styles from "./BringList.module.scss";
import type { BringListProps } from "./BringList.types";

export const BringList = (props: BringListProps) => {
  const { documents } = props;
  const { toText } = useDetailText();

  return (
    <div>
      <h2 className={ui.h2}>{BRING_COPY.heading}</h2>
      <ul className={ui.rows}>
        {documents.map((document) => (
          <li key={document.id}>
            {toText(document.label)}
            {document.note && <span className={styles.note}>{toText(document.note)}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
};
