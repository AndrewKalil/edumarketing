import { Checkbox } from "antd";

import { BrandColourRow } from "../BrandColourRow";
import { ChangeRow } from "../ChangeRow";
import { CHANGE_GROUP_COPY } from "./ChangeGroup.constants";
import { useChangeGroup } from "./ChangeGroup.hooks";
import styles from "./ChangeGroup.module.scss";
import { getChangeGroupTitle, splitBrandColourChanges } from "./ChangeGroup.utils";
import type { ChangeGroupProps } from "./ChangeGroup.types";

// All the changes to one item, in the order they were made, under the item's name. The checkbox selects them all.
export const ChangeGroup = (props: ChangeGroupProps) => {
  const { group, shared } = props;
  const { isChecked, isIndeterminate, onToggleHandler } = useChangeGroup(props);
  const { colourChanges, otherChanges } = splitBrandColourChanges(group);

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
        {colourChanges.length > 0 ? <BrandColourRow changes={colourChanges} shared={shared} /> : null}
        {otherChanges.map((change) => (
          <ChangeRow key={change.id} change={change} shared={shared} />
        ))}
      </ul>
    </section>
  );
};
