export interface RepeatWeekModalProps {
  isOpen: boolean;
  isPending: boolean;
  // YYYY-MM-DD Monday of the week being repeated.
  sourceMonday: string;
  // Mondays (YYYY-MM-DD) that already have a menu, published or in my draft.
  existingMondays: string[];
  onConfirm: (until: string) => void;
  onCancel: () => void;
}

export interface RepeatWeekTarget {
  monday: string;
  label: string;
  isSkipped: boolean;
}
