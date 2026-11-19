import { ChangeRow } from "../ChangeRow";
import styles from "./ChangeGroup.module.scss";
import { getChangeGroupTitle } from "./ChangeGroup.utils";
import type { ChangeGroupProps } from "./ChangeGroup.types";

// All the changes to one item, in the order they were made, under the item's name.
export const ChangeGroup = (props: ChangeGroupProps) => {
  const { group, shared } = props;

  return (
    <section className={styles.group}>
      <h2 className={styles.title}>{getChangeGroupTitle(group, shared.rowNames)}</h2>
      <ul className={styles.list}>
        {group.changes.map((change) => (
          <ChangeRow key={change.id} change={change} shared={shared} />
        ))}
      </ul>
    </section>
  );
};
