import { Checkbox, Modal } from "antd";

import { COURSE_PAGE_COPY } from "../../CourseEditPage.constants";
import { useCopyMaterialsDialog } from "./CopyMaterialsDialog.hooks";
import type { CopyMaterialsDialogProps } from "./CopyMaterialsDialog.types";

// Pick the grades that get this grade's book list and curriculum.
export const CopyMaterialsDialog = (props: CopyMaterialsDialogProps) => {
  const { source, onCancel } = props;
  const { options, checkedRowIds, onCheckedChangeHandler, onConfirmHandler } = useCopyMaterialsDialog(props);

  return (
    <Modal
      open
      destroyOnHidden
      title={COURSE_PAGE_COPY.copyDialogTitle(source.grade.title)}
      okText={COURSE_PAGE_COPY.copyDialogOk}
      cancelText={COURSE_PAGE_COPY.cancel}
      okButtonProps={{ disabled: checkedRowIds.length === 0 }}
      onOk={onConfirmHandler}
      onCancel={onCancel}
    >
      <div className="flex flex-col gap-3">
        <p className="m-0 text-sm text-[color:var(--color-muted)]">{COURSE_PAGE_COPY.copyDialogHint}</p>
        <Checkbox.Group
          className="flex flex-col gap-2"
          options={options}
          value={checkedRowIds}
          onChange={onCheckedChangeHandler}
        />
      </div>
    </Modal>
  );
};
