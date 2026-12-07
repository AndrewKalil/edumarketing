export interface DangerZoneCardProps {
  schoolName: string;
  isActive: boolean;
  isBusy: boolean;
  onChangeActive: (isActive: boolean) => void;
}
