import { Tag } from "antd";

import { useMemberAccess, usePermissions } from "~hooks";

import { YOUR_ACCESS_COPY } from "./YourAccessCard.constants";
import styles from "./YourAccessCard.module.scss";

export const YourAccessCard = () => {
  const { roleLabel, sectionLabels, isAllSections } = useMemberAccess();
  const { can } = usePermissions();

  return (
    <section className={styles.card}>
      <h2 className={styles.title}>{YOUR_ACCESS_COPY.title}</h2>
      <div className="flex flex-wrap gap-1">
        <Tag>{roleLabel}</Tag>
        {isAllSections && <Tag>{YOUR_ACCESS_COPY.allSections}</Tag>}
        {!isAllSections && sectionLabels.length === 0 && <Tag>{YOUR_ACCESS_COPY.noSections}</Tag>}
        {!isAllSections && sectionLabels.map((label) => <Tag key={label}>{label}</Tag>)}
      </div>
      {!can.publish() && <p className={styles.note}>{YOUR_ACCESS_COPY.askAdmin}</p>}
    </section>
  );
};
