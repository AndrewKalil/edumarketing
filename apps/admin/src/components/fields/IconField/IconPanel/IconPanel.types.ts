export interface IconPanelProps {
  value: string | null;
  onPick: (icon: string | null) => void;
  onClose: () => void;
}
