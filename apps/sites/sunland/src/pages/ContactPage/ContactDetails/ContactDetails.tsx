import cn from "classnames";

import { EmptyNote } from "~components";
import { CONTACT_COPY } from "~constants/copy/contact";
import ui from "~styles/ui.module.scss";

import styles from "./ContactDetails.module.scss";
import { getContactDetailRows } from "./ContactDetails.utils";
import type { ContactDetailsProps } from "./ContactDetails.types";

export const ContactDetails = (props: ContactDetailsProps) => {
  const rows = getContactDetailRows(props);

  if (rows.length === 0) return <EmptyNote text={CONTACT_COPY.empty.text} title={CONTACT_COPY.empty.title} />;

  return (
    <ul className={cn(ui.rows, ui.rowsTwo, styles.list)}>
      {rows.map(({ label, value, href }) => (
        <li key={label}>
          <span className={styles.label}>{label}</span>
          <span>{href ? <a href={href}>{value}</a> : value}</span>
        </li>
      ))}
    </ul>
  );
};
