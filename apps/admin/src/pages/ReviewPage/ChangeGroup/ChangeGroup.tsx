import { Checkbox } from "antd";

import { ChangeRow } from "../ChangeRow";
import { CHANGE_GROUP_COPY } from "./ChangeGroup.constants";
import { useChangeGroup } from "./ChangeGroup.hooks";
import styles from "./ChangeGroup.module.scss";
import { getChangeGroupTitle } from "./ChangeGroup.utils";
import type { ChangeGroupProps } from "./ChangeGroup.types";

// All the changes to one item, in the order they were made, under the item's name. The checkbox selects them all.
export const ChangeGroup = (props: ChangeGroupProps) => {
  const { group, shared } = props;
  const { isChecked, isIndeterminate, onToggleHandler } = useChangeGroup(props);

  return (
    <section className={styles.group}>
      <div className={styles.header}>
        <Checkbox
          checked={isChecked}
          indeterminate={isIndeterminate}
          aria-label={CHANGE_GROUP_COPY.select}
          onChange={onToggleHandler}
        />
        <h2 className={styles.title}>{getChangeGroupTitle(group, shared.rowNames)}</h2>
      </div>
      <ul className={styles.list}>
        {group.changes.map((change) => (
          <ChangeRow key={change.id} change={change} shared={shared} />
        ))}
      </ul>
    </section>
  );
};
