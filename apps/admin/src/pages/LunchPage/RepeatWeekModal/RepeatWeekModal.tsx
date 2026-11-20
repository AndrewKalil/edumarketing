import { DatePicker, FormControlLabel } from "@kalortech/shared-components";
import { Modal } from "antd";

import { REPEAT_WEEK_COPY, REPEAT_WEEK_UNTIL_NAME } from "./RepeatWeekModal.constants";
import { useRepeatWeekModal } from "./RepeatWeekModal.hooks";
import type { RepeatWeekModalProps } from "./RepeatWeekModal.types";

// Pick the last day of the range; every following week up to it gets a copy of this menu. Weeks that already have a
// menu are listed as skipped and never overwritten.
export const RepeatWeekModal = (props: RepeatWeekModalProps) => {
  const { isOpen, isPending, onCancel } = props;
  const { until, targets, error, isConfirmDisabled, onUntilChange, onConfirmHandler } = useRepeatWeekModal(props);

  return (
    <Modal
      open={isOpen}
      title={REPEAT_WEEK_COPY.title}
      okText={REPEAT_WEEK_COPY.confirm}
      cancelText={REPEAT_WEEK_COPY.cancel}
      okButtonProps={{ disabled: isConfirmDisabled, loading: isPending }}
      destroyOnHidden
      onOk={onConfirmHandler}
      onCancel={onCancel}
    >
      <div className="flex flex-col gap-4">
        <p className="m-0 text-sm text-[color:var(--color-muted)]">{REPEAT_WEEK_COPY.intro}</p>
        <FormControlLabel label={REPEAT_WEEK_COPY.untilLabel} name={REPEAT_WEEK_UNTIL_NAME} layout="vertical">
          <DatePicker id={REPEAT_WEEK_UNTIL_NAME} name={REPEAT_WEEK_UNTIL_NAME} value={until} error={error} onChange={onUntilChange} />
        </FormControlLabel>
        {targets.length > 0 ? (
          <ul className="m-0 flex list-none flex-col gap-1 p-0 text-sm">
            {targets.map((target) => (
              <li key={target.monday} className="flex justify-between gap-4 text-[color:var(--color-ink)]">
                <span>{target.label}</span>
                <span className="text-[color:var(--color-muted)]">
                  {target.isSkipped ? REPEAT_WEEK_COPY.skipped : REPEAT_WEEK_COPY.willCopy}
                </span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </Modal>
  );
};
