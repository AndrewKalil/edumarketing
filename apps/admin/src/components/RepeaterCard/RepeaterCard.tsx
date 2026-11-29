import { Button, Tooltip } from "antd";
import { Plus } from "lucide-react";

import { CardSection } from "../CardSection";
import { SortableList } from "../SortableList";
import { REPEATER_HANDLE_OFFSET_CLASS, REPEATER_ICON_SIZE, REPEATER_SOFT_LIMIT } from "./RepeaterCard.constants";
import { useRepeaterCard } from "./RepeaterCard.hooks";
import { RepeaterEmptyState } from "./RepeaterEmptyState";
import type { RepeaterCardProps, RepeaterRowBase } from "./RepeaterCard.types";

// A short ordered list edited in place: each row autosaves, drags by its handle and has a menu for the rest.
// Adding is the plus in the card header, so an empty list needs no button of its own.
export const RepeaterCard = <TRow extends RepeaterRowBase>(props: RepeaterCardProps<TRow>) => {
  const { title, description, footer, extraAction, rows, copy } = props;
  const { isReadOnly, announcement, onAddHandler, onReorderHandler, renderItemHandler, getHandleLabelHandler } =
    useRepeaterCard(props);

  return (
    <CardSection
      title={title}
      description={description}
      footer={footer}
      action={
        isReadOnly ? null : (
          <div className="flex items-center gap-1">
            {extraAction}
            <Tooltip title={copy.addLabel}>
              <Button
                type="text"
                aria-label={copy.addLabel}
                icon={<Plus size={REPEATER_ICON_SIZE + 4} aria-hidden="true" />}
                onClick={onAddHandler}
              />
            </Tooltip>
          </div>
        )
      }
    >
      {rows.length === 0 ? (
        <RepeaterEmptyState title={copy.emptyTitle} hint={copy.emptyHint} />
      ) : (
        <>
          <SortableList<TRow>
            items={rows}
            variant="plain"
            isDisabled={isReadOnly}
            handleClassName={REPEATER_HANDLE_OFFSET_CLASS}
            renderItem={renderItemHandler}
            getHandleLabel={getHandleLabelHandler}
            onReorder={onReorderHandler}
          />
          {rows.length > REPEATER_SOFT_LIMIT && (
            <p className="m-0 text-xs text-[color:var(--color-warning)]">{copy.longList}</p>
          )}
        </>
      )}
      <div className="sr-only" aria-live="polite">
        {announcement}
      </div>
    </CardSection>
  );
};
