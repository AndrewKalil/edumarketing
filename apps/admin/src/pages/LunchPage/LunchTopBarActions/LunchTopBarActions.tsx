import { useCallback } from "react";
import { DatePicker } from "@kalortech/shared-components";
import { useDisclosure } from "@kalortech/shared-logic";
import { Button, Tooltip } from "antd";
import { CalendarCheck, CalendarDays, ChevronLeft, ChevronRight, Copy, CopyPlus, FileUp, Repeat } from "lucide-react";

import { LUNCH_PAGE_COPY } from "../LunchPage.constants";
import { LUNCH_TOP_BAR_ICON_SIZE, LUNCH_WEEK_PICKER_CLASS_NAMES, LUNCH_WEEK_PICKER_NAME } from "./LunchTopBarActions.constants";
import type { LunchTopBarActionsProps } from "./LunchTopBarActions.types";

// Week navigation, then icon-only menu actions. Copy last week shows on an empty week; the other two on a week with a menu.
export const LunchTopBarActions = (props: LunchTopBarActionsProps) => {
  const {
    isCompact,
    monday,
    isEmptyWeek,
    canCopyLast,
    isWorking,
    onPrev,
    onNext,
    onToday,
    onWeekPick,
    onCopyLast,
    onCopyNext,
    onRepeat,
    canUploadMenu,
    onUploadMenu,
  } = props;
  const { isOpen: isPickerOpen, onOpenHandler, onCloseHandler } = useDisclosure();

  const onPickerOpenChangeHandler = useCallback(
    (isOpen: boolean) => (isOpen ? onOpenHandler() : onCloseHandler()),
    [onOpenHandler, onCloseHandler],
  );

  return (
    <div className="flex min-w-0 items-center gap-1 sm:gap-2">
      {isCompact ? (
        <Button
          size="small"
          icon={<CalendarCheck size={LUNCH_TOP_BAR_ICON_SIZE} />}
          aria-label={LUNCH_PAGE_COPY.today}
          onClick={onToday}
        />
      ) : (
        <Button size="small" onClick={onToday}>
          {LUNCH_PAGE_COPY.today}
        </Button>
      )}
      <Button
        size="small"
        icon={<ChevronLeft size={LUNCH_TOP_BAR_ICON_SIZE} />}
        aria-label={LUNCH_PAGE_COPY.previousWeek}
        onClick={onPrev}
      />
      <Button
        size="small"
        icon={<ChevronRight size={LUNCH_TOP_BAR_ICON_SIZE} />}
        aria-label={LUNCH_PAGE_COPY.nextWeek}
        onClick={onNext}
      />
      <div className="relative">
        <Tooltip title={LUNCH_PAGE_COPY.weekPicker}>
          <Button
            size="small"
            icon={<CalendarDays size={LUNCH_TOP_BAR_ICON_SIZE} />}
            aria-label={LUNCH_PAGE_COPY.weekPicker}
            aria-expanded={isPickerOpen}
            onClick={onOpenHandler}
          />
        </Tooltip>
        {/* The calendar popup only: the button above is the visible control, the week is named in the breadcrumb. */}
        <DatePicker
          name={LUNCH_WEEK_PICKER_NAME}
          value={monday}
          open={isPickerOpen}
          allowClear={false}
          inputReadOnly
          tabIndex={-1}
          classNames={LUNCH_WEEK_PICKER_CLASS_NAMES}
          onOpenChange={onPickerOpenChangeHandler}
          onChange={onWeekPick}
        />
      </div>
      {canUploadMenu && (
        <Tooltip title={LUNCH_PAGE_COPY.uploadMenu} placement="bottomRight">
          <Button
            type="text"
            icon={<FileUp size={LUNCH_TOP_BAR_ICON_SIZE} />}
            aria-label={LUNCH_PAGE_COPY.uploadMenu}
            onClick={onUploadMenu}
          />
        </Tooltip>
      )}
      {isEmptyWeek ? (
        <Tooltip title={canCopyLast ? LUNCH_PAGE_COPY.copyLastWeek : LUNCH_PAGE_COPY.copyLastWeekUnavailable} placement="bottomRight">
          <span>
            <Button
              type="text"
              disabled={!canCopyLast || isWorking}
              icon={<Copy size={LUNCH_TOP_BAR_ICON_SIZE} />}
              aria-label={LUNCH_PAGE_COPY.copyLastWeek}
              onClick={onCopyLast}
            />
          </span>
        </Tooltip>
      ) : (
        <>
          <Tooltip title={LUNCH_PAGE_COPY.copyNextWeek} placement="bottomRight">
            <span>
              <Button
                type="text"
                disabled={isWorking}
                icon={<CopyPlus size={LUNCH_TOP_BAR_ICON_SIZE} />}
                aria-label={LUNCH_PAGE_COPY.copyNextWeek}
                onClick={onCopyNext}
              />
            </span>
          </Tooltip>
          <Tooltip title={LUNCH_PAGE_COPY.repeatWeek} placement="bottomRight">
            <span>
              <Button
                type="text"
                disabled={isWorking}
                icon={<Repeat size={LUNCH_TOP_BAR_ICON_SIZE} />}
                aria-label={LUNCH_PAGE_COPY.repeatWeek}
                onClick={onRepeat}
              />
            </span>
          </Tooltip>
        </>
      )}
    </div>
  );
};
