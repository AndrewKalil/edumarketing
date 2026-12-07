export interface ColourFieldProps {
  label: string;
  name: string;
  value: string | null;
  isReadOnly: boolean;
  onPick: (hex: string) => void;
  onClose: () => void;
}
