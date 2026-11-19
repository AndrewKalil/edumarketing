import { Button, Dropdown } from "antd";
import { Ellipsis } from "lucide-react";

import { EVENT_ACTIONS_COPY } from "./EventActions.constants";
import { useEventActions } from "./EventActions.hooks";
import type { EventActionsProps } from "./EventActions.types";

export const EventActions = (props: EventActionsProps) => {
  const { menuItems, onMenuClickHandler } = useEventActions(props);

  return (
    <Dropdown menu={{ items: menuItems, onClick: onMenuClickHandler }} trigger={["click"]}>
      <Button aria-label={EVENT_ACTIONS_COPY.menuLabel} icon={<Ellipsis aria-hidden="true" />} />
    </Dropdown>
  );
};
