export interface LunchMenuActionsProps {
  isEmptyWeek: boolean;
  canCopyLast: boolean;
  isWorking: boolean;
  canUploadMenu: boolean;
  onCopyLast: () => void;
  onCopyNext: () => void;
  onRepeat: () => void;
  onUploadMenu: () => void;
}
