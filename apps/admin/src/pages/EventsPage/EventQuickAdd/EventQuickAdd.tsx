import { useCallback, useRef, useState } from "react";
import { EVENT_CATEGORY_LABELS, EventCategory } from "@edumarketing/domain";
import { DatePicker, DateTimePicker, FormControlLabel, Input, Select, Switch } from "@kalortech/shared-components";
import { Button, Modal } from "antd";

import { fromDayValue, fromPickerValue, toDayValue, toPickerValue } from "~components";

import { buildQuickAddInitialValues, QUICK_ADD_COPY } from "./EventQuickAdd.constants";
import type {
  DatePickerChange,
  DateTimePickerChange,
  EventQuickAddProps,
  QuickAddValues,
} from "./EventQuickAdd.types";

const CATEGORY_OPTIONS = Object.entries(EVENT_CATEGORY_LABELS).map(([value, label]) => ({
  value: value as EventCategory,
  label,
}));

// Inline popover for quick-adding an event from the calendar. Local state only; row is created on Save.
// Clicking outside triggers onClose; if the form is untouched no draft row is created.
export const EventQuickAdd = (props: EventQuickAddProps) => {
  const { slot, timezone, onClose, onSave, onMoreOptions } = props;
  const [values, setValues] = useState<QuickAddValues>(() => buildQuickAddInitialValues(slot));
  const isTouched = useRef(false);

  const onTitleChangeHandler = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    isTouched.current = true;
    setValues((prev) => ({ ...prev, title: event.target.value }));
  }, []);

  const onAllDayChangeHandler = useCallback(
    (event: { target: { value: boolean } }) => {
      isTouched.current = true;
      setValues((prev) => ({ ...prev, isAllDay: event.target.value }));
    },
    [],
  );

  const onStartsAtTimeChangeHandler = useCallback(
    (event: DateTimePickerChange) => {
      isTouched.current = true;
      const utc = fromPickerValue(event.target.value, timezone);
      if (utc !== null) setValues((prev) => ({ ...prev, startsAt: utc }));
    },
    [timezone],
  );

  const onStartsAtDayChangeHandler = useCallback(
    (event: DatePickerChange) => {
      isTouched.current = true;
      const utc = fromDayValue(event.target.value, timezone);
      if (utc !== null) setValues((prev) => ({ ...prev, startsAt: utc }));
    },
    [timezone],
  );

  const onEndsAtTimeChangeHandler = useCallback(
    (event: DateTimePickerChange) => {
      isTouched.current = true;
      const utc = fromPickerValue(event.target.value, timezone);
      if (utc !== null) setValues((prev) => ({ ...prev, endsAt: utc }));
    },
    [timezone],
  );

  const onEndsAtDayChangeHandler = useCallback(
    (event: DatePickerChange) => {
      isTouched.current = true;
      const utc = fromDayValue(event.target.value, timezone);
      if (utc !== null) setValues((prev) => ({ ...prev, endsAt: utc }));
    },
    [timezone],
  );

  const onCategoryChangeHandler = useCallback(
    (event: { target: { value: EventCategory | null } }) => {
      isTouched.current = true;
      setValues((prev) => ({ ...prev, category: event.target.value ?? EventCategory.School }));
    },
    [],
  );

  const onPlaceChangeHandler = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    isTouched.current = true;
    setValues((prev) => ({ ...prev, place: event.target.value }));
  }, []);

  const onSaveHandler = useCallback(() => {
    if (!values.title.trim()) return;
    onSave(values);
    onClose();
  }, [values, onSave, onClose]);

  const onMoreOptionsHandler = useCallback(() => {
    if (!values.title.trim()) {
      onClose();
      return;
    }
    const rowId = onSave(values);
    onMoreOptions(rowId);
  }, [values, onSave, onMoreOptions, onClose]);

  const startsAtPickerValue = toPickerValue(values.startsAt, timezone);
  const endsAtPickerValue = toPickerValue(values.endsAt, timezone);
  const startsAtDayValue = toDayValue(values.startsAt, timezone);
  const endsAtDayValue = toDayValue(values.endsAt, timezone);

  return (
    <Modal
      open
      title={null}
      footer={null}
      closable
      onCancel={onClose}
      width={340}
      styles={{ body: { padding: "1rem", display: "flex", flexDirection: "column", gap: "0.75rem" } }}
    >
      <FormControlLabel label="" name="quick-title" layout="vertical">
        <Input
          id="quick-title"
          name="quick-title"
          value={values.title}
          placeholder={QUICK_ADD_COPY.titlePlaceholder}
          onChange={onTitleChangeHandler}
          autoFocus
        />
      </FormControlLabel>

      <FormControlLabel label={QUICK_ADD_COPY.allDayLabel} name="quick-allday" layout="vertical">
        <Switch
          id="quick-allday"
          name="quick-allday"
          value={values.isAllDay}
          onChange={onAllDayChangeHandler}
        />
      </FormControlLabel>

      {values.isAllDay ? (
        <>
          <FormControlLabel label={QUICK_ADD_COPY.startLabel} name="quick-starts-day" layout="vertical">
            <DatePicker
              id="quick-starts-day"
              name="quick-starts-day"
              value={startsAtDayValue}
              onChange={onStartsAtDayChangeHandler}
            />
          </FormControlLabel>
          <FormControlLabel label={QUICK_ADD_COPY.endLabel} name="quick-ends-day" layout="vertical">
            <DatePicker
              id="quick-ends-day"
              name="quick-ends-day"
              value={endsAtDayValue}
              onChange={onEndsAtDayChangeHandler}
            />
          </FormControlLabel>
        </>
      ) : (
        <>
          <FormControlLabel label={QUICK_ADD_COPY.startLabel} name="quick-starts-at" layout="vertical">
            <DateTimePicker
              id="quick-starts-at"
              name="quick-starts-at"
              value={startsAtPickerValue}
              onChange={onStartsAtTimeChangeHandler}
            />
          </FormControlLabel>
          <FormControlLabel label={QUICK_ADD_COPY.endLabel} name="quick-ends-at" layout="vertical">
            <DateTimePicker
              id="quick-ends-at"
              name="quick-ends-at"
              value={endsAtPickerValue}
              onChange={onEndsAtTimeChangeHandler}
            />
          </FormControlLabel>
        </>
      )}

      <FormControlLabel label={QUICK_ADD_COPY.categoryLabel} name="quick-category" layout="vertical">
        <Select<EventCategory>
          id="quick-category"
          name="quick-category"
          value={values.category}
          options={CATEGORY_OPTIONS}
          onChange={onCategoryChangeHandler}
        />
      </FormControlLabel>

      <FormControlLabel label={QUICK_ADD_COPY.placeLabel} name="quick-place" layout="vertical">
        <Input
          id="quick-place"
          name="quick-place"
          value={values.place}
          onChange={onPlaceChangeHandler}
        />
      </FormControlLabel>

      <div className="flex justify-between gap-2 pt-1">
        <Button type="link" size="small" onClick={onMoreOptionsHandler}>
          {QUICK_ADD_COPY.moreOptions}
        </Button>
        <Button type="primary" disabled={!values.title.trim()} onClick={onSaveHandler}>
          {QUICK_ADD_COPY.save}
        </Button>
      </div>
    </Modal>
  );
};
