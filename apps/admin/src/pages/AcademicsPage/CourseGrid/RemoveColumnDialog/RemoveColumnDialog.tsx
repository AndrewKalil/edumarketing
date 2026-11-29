import { Modal } from "antd";

import { COURSE_GRID_COPY } from "../CourseGrid.constants";
import type { RemoveColumnDialogProps } from "../CourseGrid.types";

// Asks before a column that still holds text leaves the website, and says how many subjects use it.
export const RemoveColumnDialog = (props: RemoveColumnDialogProps) => {
  const { level, filledCount, onCancel, onConfirm } = props;

  return (
    <Modal
      open={level !== null}
      destroyOnHidden
      title={COURSE_GRID_COPY.dialogTitle(level?.heading || COURSE_GRID_COPY.unnamedColumn)}
      okText={COURSE_GRID_COPY.dialogConfirm}
      cancelText={COURSE_GRID_COPY.dialogCancel}
      okButtonProps={{ danger: true }}
      onOk={onConfirm}
      onCancel={onCancel}
    >
      <p className="m-0 text-[color:var(--color-ink-2)]">{COURSE_GRID_COPY.dialogBody(filledCount)}</p>
    </Modal>
  );
};
