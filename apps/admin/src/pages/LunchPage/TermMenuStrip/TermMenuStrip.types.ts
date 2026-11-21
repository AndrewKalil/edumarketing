import type { DocumentEntry } from "~hooks";

export interface TermMenuStripProps {
  menus: DocumentEntry[];
  onOpen: (documentId: string) => void;
}

export interface TermMenuButtonProps {
  entry: DocumentEntry;
  onOpen: (documentId: string) => void;
}
