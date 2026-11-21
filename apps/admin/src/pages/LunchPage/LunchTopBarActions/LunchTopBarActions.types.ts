import type { DatePickerProps } from "@kalortech/shared-components";

export interface LunchTopBarActionsProps {
  // Phone width: Today becomes an icon so nothing clips.
  isCompact: boolean;
  // YYYY-MM-DD Monday of the shown week.
  monday: string;
  // The shown week has no menu yet.
  isEmptyWeek: boolean;
  canCopyLast: boolean;
  isWorking: boolean;
  onPrev: () => void;
  onNext: () => void;
  onToday: () => void;
  onWeekPick: DatePickerProps["onChange"];
  onCopyLast: () => void;
  onCopyNext: () => void;
  onRepeat: () => void;
  // Only people who may create lunch menu documents see the term menu upload button.
  canUploadMenu: boolean;
  onUploadMenu: () => void;
}
