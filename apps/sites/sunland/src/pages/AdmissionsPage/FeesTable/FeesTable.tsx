import { Link } from "react-router-dom";

import { ADMISSION_FEES_COPY } from "~constants/copy/admissions";
import { useDetailText } from "~hooks";
import ui from "~styles/ui.module.scss";

import { FEES_LINK } from "./FeesTable.constants";
import styles from "./FeesTable.module.scss";
import type { FeesTableProps } from "./FeesTable.types";

export const FeesTable = (props: FeesTableProps) => {
  const { fees } = props;
  const { toText } = useDetailText();
  const { columns } = ADMISSION_FEES_COPY;

  return (
    <div>
      <h2 className={ui.h2}>{ADMISSION_FEES_COPY.heading}</h2>
      {fees.length > 0 ? (
        <table className={styles.table}>
          <thead>
            <tr>
              <th scope="col">{columns.level}</th>
              <th scope="col">{columns.amount}</th>
            </tr>
          </thead>
          <tbody>
            {fees.map((fee) => (
              <tr key={fee.id}>
                <td>
                  {toText(fee.level)}
                  {fee.note && <span className={styles.rowNote}>{toText(fee.note)}</span>}
                </td>
                <td>{toText(fee.amountText)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>{ADMISSION_FEES_COPY.empty}</p>
      )}
      <p className={styles.note}>
        {fees.length > 0 && `${ADMISSION_FEES_COPY.note} `}
        <Link to={FEES_LINK}>{ADMISSION_FEES_COPY.link}</Link>
      </p>
    </div>
  );
};
