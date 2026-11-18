export interface SchoolPickerItemProps {
  schoolSlug: string;
  name: string;
  isInactive: boolean;
  isRemembered: boolean;
  onSelect: (schoolSlug: string) => void;
}
