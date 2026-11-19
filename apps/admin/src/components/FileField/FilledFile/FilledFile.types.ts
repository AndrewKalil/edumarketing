export interface FilledFileProps {
  mediaId: string;
  isReadOnly: boolean;
  isRemovable: boolean;
  onReplace: () => void;
  onRemove: () => void;
}
