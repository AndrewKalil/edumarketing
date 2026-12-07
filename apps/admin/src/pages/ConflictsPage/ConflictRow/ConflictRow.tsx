import { RadioGroup } from "@kalortech/shared-components";

import type { ConflictChoice } from "~services";

import { CONFLICT_CHOICE_OPTIONS, CONFLICT_ROW_COPY, USE_PUBLISHED_ONLY_OPTIONS } from "./ConflictRow.constants";
import styles from "./ConflictRow.module.scss";
import type { ConflictRowProps } from "./ConflictRow.types";

// One clashing field: the published value next to the draft value, and (for admins) the choice between them.
export const ConflictRow = (props: ConflictRowProps) => {
  const { item, choice, isReadonly, isDisabled, onChange } = props;
  const { key, rowLabel, fieldLabel, publishedValue, draftValue, isRowGone } = item;

  return (
    <li className={styles.row}>
      <div className={styles.heading}>
        <strong>{rowLabel}</strong>
        <span className={styles.meta}>{fieldLabel}</span>
      </div>
      <dl className={styles.values}>
        <div>
          <dt className={styles.meta}>{CONFLICT_ROW_COPY.published}</dt>
          <dd className={styles.value}>{publishedValue}</dd>
        </div>
        <div>
          <dt className={styles.meta}>{CONFLICT_ROW_COPY.draft}</dt>
          <dd className={styles.value}>{draftValue}</dd>
        </div>
      </dl>
      {isReadonly ? null : (
        <RadioGroup<ConflictChoice | undefined>
          name={key}
          aria-label={CONFLICT_ROW_COPY.choose}
          value={choice}
          options={isRowGone ? USE_PUBLISHED_ONLY_OPTIONS : CONFLICT_CHOICE_OPTIONS}
          disabled={isDisabled}
          onChange={onChange}
        />
      )}
    </li>
  );
};
