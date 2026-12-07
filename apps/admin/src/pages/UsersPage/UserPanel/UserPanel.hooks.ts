import { useCallback, useEffect, useState } from "react";
import type { ChangeEvent } from "react";

import { SECTION_EDITOR_ROLE } from "~services";
import type { MemberRole, SectionKey } from "~services";

import type { UserPanelProps } from "./UserPanel.types";

// Role and sections save as soon as the combination is valid (no Save button). A section editor with no
// sections is held back, and the hint explains why nothing was saved.
export const useUserPanel = (props: UserPanelProps) => {
  const { user, onUpdateAccess, onTurnOff, onTurnOn, onResend } = props;
  const [role, setRole] = useState<MemberRole>(SECTION_EDITOR_ROLE);
  const [sections, setSections] = useState<SectionKey[]>([]);

  useEffect(() => {
    if (!user) return;
    setRole(user.role);
    setSections(user.sections);
  }, [user]);

  const save = useCallback(
    (nextRole: MemberRole, nextSections: SectionKey[]) => {
      if (!user?.memberId) return;
      onUpdateAccess({ memberId: user.memberId, role: nextRole, sections: nextSections });
    },
    [onUpdateAccess, user],
  );

  const onRoleChangeHandler = useCallback(
    (event: ChangeEvent<unknown>) => {
      const { value } = event.target as unknown as { value: MemberRole };
      setRole(value);
      if (value !== SECTION_EDITOR_ROLE) {
        setSections([]);
        save(value, []);
        return;
      }
      if (sections.length > 0) save(value, sections);
    },
    [save, sections],
  );

  const onSectionsChangeHandler = useCallback(
    (event: ChangeEvent<unknown>) => {
      const { value } = event.target as unknown as { value: SectionKey[] };
      setSections(value);
      if (value.length > 0) save(role, value);
    },
    [role, save],
  );

  const onTurnOffHandler = useCallback(() => user && onTurnOff(user), [onTurnOff, user]);
  const onTurnOnHandler = useCallback(() => user && onTurnOn(user), [onTurnOn, user]);
  const onResendHandler = useCallback(() => user && onResend(user), [onResend, user]);

  return {
    role,
    sections,
    isSectionEditor: role === SECTION_EDITOR_ROLE,
    isMissingSections: role === SECTION_EDITOR_ROLE && sections.length === 0,
    onRoleChangeHandler,
    onSectionsChangeHandler,
    onTurnOffHandler,
    onTurnOnHandler,
    onResendHandler,
  };
};
