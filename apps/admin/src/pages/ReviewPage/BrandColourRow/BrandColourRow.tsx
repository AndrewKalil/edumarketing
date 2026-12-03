import { formatDateTime } from "@kalortech/shared-logic";
import { Button, Checkbox } from "antd";
import cn from "classnames";

import styles from "../ChangeRow/ChangeRow.module.scss";
import { REVIEW_ROW_ID_PREFIX } from "../ReviewPage.constants";
import { BRAND_COLOUR_ROW_COPY } from "./BrandColourRow.constants";
import { useBrandColourRow } from "./BrandColourRow.hooks";
import { getColourDifferences } from "./BrandColourRow.utils";
import { ColourChange } from "./ColourChange";
import type { BrandColourRowProps } from "./BrandColourRow.types";

// One row for the school's colour change, however many columns it wrote.
export const BrandColourRow = (props: BrandColourRowProps) => {
  const { changes, shared } = props;
  const { isChecked, isIndeterminate, errorMessages, onToggleHandler, onUndoHandler } = useBrandColourRow(props);

  return (
    <li
      id={`${REVIEW_ROW_ID_PREFIX}${changes[0].id}`}
      tabIndex={-1}
      className={cn(styles.row, errorMessages.length > 0 && styles.failed)}
    >
      <Checkbox
        checked={isChecked}
        indeterminate={isIndeterminate}
        aria-label={BRAND_COLOUR_ROW_COPY.select}
        onChange={onToggleHandler}
      />
      <div className={styles.body}>
        <div className={styles.title}>
          <strong>{BRAND_COLOUR_ROW_COPY.title}</strong>
          {getColourDifferences(changes).map((difference) => (
            <ColourChange key={difference.field} difference={difference} />
          ))}
        </div>
        <span className={styles.meta}>{`${shared.authorLabel} · ${formatDateTime(changes[0].createdAt)}`}</span>
        {errorMessages.map((message) => (
          <p key={message} role="alert" className={styles.error}>
            {message}
          </p>
        ))}
      </div>
      {shared.canEditDraft ? (
        <Button size="small" disabled={shared.isBusy} onClick={onUndoHandler}>
          {BRAND_COLOUR_ROW_COPY.undo}
        </Button>
      ) : null}
    </li>
  );
};
