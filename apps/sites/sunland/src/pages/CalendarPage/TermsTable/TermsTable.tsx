import { TERMS_COPY } from "~constants/copy/calendar";

import { TermRow } from "../TermRow";
import styles from "./TermsTable.module.scss";
import type { TermsTableProps } from "./TermsTable.types";

export const TermsTable = (props: TermsTableProps) => {
  const { terms } = props;
  const { columns } = TERMS_COPY;

  return (
    <div className={styles.box}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th scope="col">{columns.term}</th>
            <th scope="col">{columns.begins}</th>
            <th scope="col">{columns.midterm}</th>
            <th scope="col">{columns.ends}</th>
          </tr>
        </thead>
        <tbody>
          {terms.map((term) => (
            <TermRow key={term.id} term={term} />
          ))}
        </tbody>
      </table>
    </div>
  );
};
