import { Button, Dropdown } from "antd";
import cn from "classnames";
import { MoreHorizontal } from "lucide-react";

import { MarkdownField, TextAreaField, TextField } from "../../fields";
import {
  REPEATER_BADGE_OFFSET_CLASS,
  REPEATER_CHIP_LINE_CLASS,
  REPEATER_COPY,
  REPEATER_ICON_SIZE,
  REPEATER_MARKDOWN_ROWS,
} from "../RepeaterCard.constants";
import { getRepeaterInputId } from "../RepeaterCard.utils";
import { useRepeaterRow } from "./RepeaterRow.hooks";
import type { RepeaterRowBase, RepeaterRowProps } from "../RepeaterCard.types";

// One row of a repeater: optional number, a reserved line for the "Needs confirming" chip, labelled fields and the actions menu.
export const RepeaterRow = <TRow extends RepeaterRowBase>(props: RepeaterRowProps<TRow>) => {
  const { row, index, tableName, columns, isNumbered, isReadOnly, needsConfirming, name } = props;
  const { menuItems, onMenuClickHandler } = useRepeaterRow(props);

  return (
    <div className="flex items-start gap-3 rounded-lg border-0 border-b border-solid border-[color:var(--color-row-line)] bg-[color:var(--color-white)] px-3 pb-4 pt-2.5 transition-colors duration-100 hover:bg-[color:var(--color-tint-2)] motion-reduce:transition-none">
      {isNumbered && (
        <span
          aria-hidden="true"
          className={cn(
            "flex size-7 shrink-0 items-center justify-center rounded-full bg-[color:var(--color-primary)] text-sm font-semibold tabular-nums text-[color:var(--color-on-primary)]",
            REPEATER_BADGE_OFFSET_CLASS,
          )}
        >
          {index + 1}
        </span>
      )}
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className={REPEATER_CHIP_LINE_CLASS}>
          {needsConfirming && (
            <span className="rounded-full border border-solid border-[color:var(--color-warning-border)] bg-[color:var(--color-warning-bg)] px-2.5 py-0.5 text-xs font-medium leading-4 text-[color:var(--color-warning)]">
              {REPEATER_COPY.needsConfirming}
            </span>
          )}
        </div>
        <div className="flex flex-wrap gap-x-3 gap-y-2">
          {columns.map((column) => {
            const inputId = getRepeaterInputId({ tableName, rowId: row.id, field: column.field });
            const fieldProps = {
              label: column.label,
              tableName,
              rowId: row.id,
              field: column.field,
              inputId,
              effectiveValue: column.getValue(row),
              placeholder: column.placeholder,
              detailContext: {
                rowTexts: columns.filter((other) => other.field !== column.field).map((other) => other.getValue(row)),
                canFillEmpty: column.canFillFromDetails ?? false,
              },
            };
            return (
              <div key={column.field} className={column.className}>
                {column.isMarkdown && <MarkdownField {...fieldProps} rows={REPEATER_MARKDOWN_ROWS} />}
                {!column.isMarkdown && column.isMultiline && <TextAreaField {...fieldProps} rows={2} />}
                {!column.isMarkdown && !column.isMultiline && <TextField {...fieldProps} />}
              </div>
            );
          })}
        </div>
      </div>
      {!isReadOnly && (
        <div className="shrink-0">
          <Dropdown menu={{ items: menuItems, onClick: onMenuClickHandler }} trigger={["click"]} placement="bottomRight">
            <Button
              type="text"
              aria-label={REPEATER_COPY.actionsFor(name)}
              icon={<MoreHorizontal size={REPEATER_ICON_SIZE} aria-hidden="true" />}
            />
          </Dropdown>
        </div>
      )}
    </div>
  );
};
