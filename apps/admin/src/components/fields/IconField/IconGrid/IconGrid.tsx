import { IconCell } from "../IconCell";
import { ICON_FIELD_COPY } from "../IconField.constants";
import { useIconGrid } from "./IconGrid.hooks";
import styles from "./IconGrid.module.scss";
import type { IconGridProps } from "./IconGrid.types";

export const IconGrid = (props: IconGridProps) => {
  const { icons, value } = props;
  const { gridRef, onCellClickHandler, onGridKeyDownHandler } = useIconGrid(props);

  return (
    <div ref={gridRef} role="group" aria-label={ICON_FIELD_COPY.gridLabel} className={styles.cells} onKeyDown={onGridKeyDownHandler}>
      {icons.map((icon) => (
        <IconCell key={icon.name} icon={icon} isSelected={icon.name === value} onClick={onCellClickHandler} />
      ))}
    </div>
  );
};
