import { Button, Dropdown } from "antd";
import { MoreHorizontal } from "lucide-react";

import { TextAreaField, TextField } from "../../fields";
import { REPEATER_COPY, REPEATER_ICON_SIZE } from "../RepeaterCard.constants";
import { getRepeaterInputId } from "../RepeaterCard.utils";
import { useRepeaterRow } from "./RepeaterRow.hooks";
import type { RepeaterRowBase, RepeaterRowProps } from "../RepeaterCard.types";

// One row of a repeater: optional number, labelled inline fields, the "Needs confirming" chip and the actions menu.
export const RepeaterRow = <TRow extends RepeaterRowBase>(props: RepeaterRowProps<TRow>) => {
  const { row, index, tableName, columns, isNumbered, isReadOnly, needsConfirming, name } = props;
  const { menuItems, onMenuClickHandler } = useRepeaterRow(props);

  return (
    <div className="flex items-start gap-3 rounded-lg border border-solid border-[color:var(--color-line)] bg-[color:var(--color-white)] px-3 py-2.5 transition-colors duration-100 hover:bg-[color:var(--color-tint-2)] motion-reduce:transition-none">
      {isNumbered && (
        <span
          aria-hidden="true"
          className="mt-1 flex size-7 shrink-0 items-center justify-center rounded-full bg-[color:var(--color-primary)] text-sm font-semibold tabular-nums text-[color:var(--color-on-primary)]"
        >
          {index + 1}
        </span>
      )}
      <div className="flex min-w-0 flex-1 flex-wrap gap-x-3 gap-y-2">
        {columns.map((column) => (
          <div key={column.field} className={column.className}>
            {column.isMultiline ? (
              <TextAreaField
                label={column.label}
                tableName={tableName}
                rowId={row.id}
                field={column.field}
                inputId={getRepeaterInputId({ tableName, rowId: row.id, field: column.field })}
                effectiveValue={column.getValue(row)}
                placeholder={column.placeholder}
                rows={2}
              />
            ) : (
              <TextField
                label={column.label}
                tableName={tableName}
                rowId={row.id}
                field={column.field}
                inputId={getRepeaterInputId({ tableName, rowId: row.id, field: column.field })}
                effectiveValue={column.getValue(row)}
                placeholder={column.placeholder}
              />
            )}
          </div>
        ))}
      </div>
      <div className="flex shrink-0 items-center gap-2 pt-6">
        {needsConfirming && (
          <span className="rounded-full border border-solid border-[color:var(--color-warning-border)] bg-[color:var(--color-warning-bg)] px-2.5 py-0.5 text-xs font-medium text-[color:var(--color-warning)]">
            {REPEATER_COPY.needsConfirming}
          </span>
        )}
        {!isReadOnly && (
          <Dropdown menu={{ items: menuItems, onClick: onMenuClickHandler }} trigger={["click"]} placement="bottomRight">
            <Button
              type="text"
              aria-label={REPEATER_COPY.actionsFor(name)}
              icon={<MoreHorizontal size={REPEATER_ICON_SIZE} aria-hidden="true" />}
            />
          </Dropdown>
        )}
      </div>
    </div>
  );
};
