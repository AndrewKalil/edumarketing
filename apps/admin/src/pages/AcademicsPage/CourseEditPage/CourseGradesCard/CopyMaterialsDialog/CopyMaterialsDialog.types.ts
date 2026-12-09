import type { TaughtGrade } from "../../CourseEditPage.types";

export interface CopyMaterialsDialogProps {
  source: TaughtGrade;
  targets: TaughtGrade[];
  onConfirm: (targetRowIds: string[]) => void;
  onCancel: () => void;
}

export interface CopyTargetOption {
  value: string;
  label: string;
}
