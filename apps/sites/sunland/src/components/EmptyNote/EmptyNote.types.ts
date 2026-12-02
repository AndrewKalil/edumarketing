import type { ReactNode } from "react";

export interface EmptyNoteProps {
  title: string;
  text: string;
  // On a tinted band the note turns white.
  isOnTint?: boolean;
  // A link under the text.
  children?: ReactNode;
}
