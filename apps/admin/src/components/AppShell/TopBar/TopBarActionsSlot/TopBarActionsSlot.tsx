import { useTopBarActions } from "~hooks";

// Renders whatever the active page pushed via useSetTopBarActions — primary action buttons, etc.
export const TopBarActionsSlot = () => {
  const { topBarActions } = useTopBarActions();

  if (!topBarActions) return null;

  return <>{topBarActions}</>;
};
