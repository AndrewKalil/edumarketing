import type { InviteStatus, InviteUserInput, MemberRole, SectionKey } from "~services";

export interface InviteDialogProps {
  isOpen: boolean;
  schoolId: string | undefined;
  onInvite: (input: InviteUserInput) => Promise<{ status: InviteStatus; email: string }>;
  onClose: () => void;
}

export interface InviteFormValues {
  email: string;
  fullName: string;
  role: MemberRole;
  sections: SectionKey[];
}
