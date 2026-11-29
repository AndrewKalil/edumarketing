import type { TimetableSchedule, TimetableSlot } from "@edumarketing/domain";

export interface TimetableSchedulesProps {
  schedules: TimetableSchedule[];
  slots: TimetableSlot[];
  newScheduleIds: ReadonlySet<string>;
  newSlotIds: ReadonlySet<string>;
}

export interface RemoveScheduleDialogProps {
  schedule: TimetableSchedule | null;
  slotCount: number;
  onCancel: () => void;
  onConfirm: () => void;
}
