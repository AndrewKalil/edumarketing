import { useCallback } from "react";
import { useFormik } from "@kalortech/shared-logic";
import { Modal } from "antd";

import type { ImageInputChangeEvent } from "~components";

import {
  LUNCH_ITEM_DRAWER_COPY,
  LUNCH_ITEM_FORM_SCHEMA,
  LUNCH_ITEM_IMAGE_FIELD,
} from "./LunchItemDrawer.constants";
import type { LunchItemDrawerProps } from "./LunchItemDrawer.types";

// The item form held in the drawer. Nothing reaches the draft until Save; closing a changed form asks first.
export const useLunchItemDrawer = (props: LunchItemDrawerProps) => {
  const { itemId, initialValues, onClose, onSave, onDelete } = props;

  const { values, errors, onChange, handleSubmit, dirty, setFieldValue } = useFormik({
    initialValues,
    validationSchema: LUNCH_ITEM_FORM_SCHEMA,
    onSubmit: (formValues) => onSave(formValues),
  });

  const onImageChangeHandler = useCallback(
    (event: ImageInputChangeEvent) => {
      void setFieldValue(LUNCH_ITEM_IMAGE_FIELD, event.target.value);
    },
    [setFieldValue],
  );

  const onSaveClickHandler = useCallback(() => handleSubmit(), [handleSubmit]);

  const onCloseRequestHandler = useCallback(() => {
    if (!dirty) {
      onClose();
      return;
    }
    Modal.confirm({
      title: LUNCH_ITEM_DRAWER_COPY.discardTitle,
      content: LUNCH_ITEM_DRAWER_COPY.discardContent,
      okText: LUNCH_ITEM_DRAWER_COPY.discardOk,
      cancelText: LUNCH_ITEM_DRAWER_COPY.discardCancel,
      okButtonProps: { danger: true },
      onOk: onClose,
    });
  }, [dirty, onClose]);

  const onDeleteConfirmHandler = useCallback(() => {
    if (itemId !== null) onDelete(itemId);
  }, [itemId, onDelete]);

  return {
    values,
    errors,
    isSaveDisabled: itemId !== null && !dirty,
    onChange,
    onImageChangeHandler,
    onSaveClickHandler,
    onCloseRequestHandler,
    onDeleteConfirmHandler,
  };
};
