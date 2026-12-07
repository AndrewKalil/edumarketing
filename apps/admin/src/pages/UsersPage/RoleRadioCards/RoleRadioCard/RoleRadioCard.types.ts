import type { MemberRole } from "~services";

export interface RoleRadioCardProps {
  role: MemberRole;
  label: string;
  description: string;
  isSelected: boolean;
  isDisabled?: boolean;
  onSelect: (role: MemberRole) => void;
}
