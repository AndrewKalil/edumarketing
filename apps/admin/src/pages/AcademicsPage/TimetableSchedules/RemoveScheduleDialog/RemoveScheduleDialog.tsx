import { Modal } from "antd";

import { TIMETABLE_COPY_TEXT } from "../../AcademicsPage.constants";
import type { RemoveScheduleDialogProps } from "../TimetableSchedules.types";

// Asks before a schedule that still holds times leaves the website, and says how many times it holds.
export const RemoveScheduleDialog = (props: RemoveScheduleDialogProps) => {
  const { schedule, slotCount, onCancel, onConfirm } = props;

  return (
    <Modal
      open={schedule !== null}
      destroyOnHidden
      title={TIMETABLE_COPY_TEXT.dialogTitle(schedule?.heading || TIMETABLE_COPY_TEXT.unnamedSchedule)}
      okText={TIMETABLE_COPY_TEXT.dialogConfirm}
      cancelText={TIMETABLE_COPY_TEXT.dialogCancel}
      okButtonProps={{ danger: true }}
      onOk={onConfirm}
      onCancel={onCancel}
    >
      <p className="m-0 text-[color:var(--color-ink-2)]">{TIMETABLE_COPY_TEXT.dialogBody(slotCount)}</p>
    </Modal>
  );
};
