import type { ChangeEvent } from "react";

export interface NoteModalProps {
  isOpen: boolean;
  title: string;
  description: string;
  label: string;
  confirmLabel: string;
  // Send back needs a reason; Submit's note is optional.
  isNoteRequired: boolean;
  isPending: boolean;
  onConfirm: (note: string) => void;
  onCancel: () => void;
}

export type NoteChangeEvent = ChangeEvent<HTMLTextAreaElement> | { target: { value: string } };
