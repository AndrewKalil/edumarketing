import { PopConfirmButton } from "@kalortech/shared-components";
import { Button, Drawer } from "antd";
import { Trash2 } from "lucide-react";

import { LunchItemFormFields } from "../LunchItemFormFields";
import {
  LUNCH_ITEM_DRAWER_COPY,
  LUNCH_ITEM_DRAWER_ICON_SIZE,
  LUNCH_ITEM_DRAWER_ROOT_STYLE,
  LUNCH_ITEM_DRAWER_WIDTH,
} from "./LunchItemDrawer.constants";
import { useLunchItemDrawer } from "./LunchItemDrawer.hooks";
import { getLunchItemDrawerTitle } from "./LunchItemDrawer.utils";
import type { LunchItemDrawerProps } from "./LunchItemDrawer.types";

// Add or edit one item. Sits below the topbar, scrolls inside, and keeps its title and Save footer in view.
export const LunchItemDrawer = (props: LunchItemDrawerProps) => {
  const { isOpen, isMobile, itemId, dayOptions } = props;
  const {
    values,
    errors,
    isSaveDisabled,
    onChange,
    onImageChangeHandler,
    onSaveClickHandler,
    onCloseRequestHandler,
    onDeleteConfirmHandler,
  } = useLunchItemDrawer(props);

  const title = getLunchItemDrawerTitle({
    isNew: itemId === null,
    dayLabel: dayOptions.find((option) => option.value === values.weekday)?.label ?? null,
  });

  return (
    <Drawer
      open={isOpen}
      placement="right"
      size={isMobile ? "100%" : LUNCH_ITEM_DRAWER_WIDTH}
      mask={false}
      rootStyle={LUNCH_ITEM_DRAWER_ROOT_STYLE}
      title={title}
      onClose={onCloseRequestHandler}
      footer={
        <div className="flex items-center justify-between gap-2">
          <div>
            {itemId === null ? null : (
              <PopConfirmButton
                Icon={Trash2}
                size={LUNCH_ITEM_DRAWER_ICON_SIZE}
                type="text"
                danger
                tooltip={LUNCH_ITEM_DRAWER_COPY.delete}
                title={LUNCH_ITEM_DRAWER_COPY.deleteConfirm}
                okText={LUNCH_ITEM_DRAWER_COPY.deleteOk}
                cancelText={LUNCH_ITEM_DRAWER_COPY.cancel}
                showPopConfirm
                onConfirm={onDeleteConfirmHandler}
              />
            )}
          </div>
          <div className="flex items-center gap-2">
            <Button onClick={onCloseRequestHandler}>{LUNCH_ITEM_DRAWER_COPY.cancel}</Button>
            <Button type="primary" disabled={isSaveDisabled} onClick={onSaveClickHandler}>
              {LUNCH_ITEM_DRAWER_COPY.save}
            </Button>
          </div>
        </div>
      }
    >
      <LunchItemFormFields
        values={values}
        errors={errors}
        dayOptions={dayOptions}
        onChange={onChange}
        onImageChange={onImageChangeHandler}
      />
    </Drawer>
  );
};
