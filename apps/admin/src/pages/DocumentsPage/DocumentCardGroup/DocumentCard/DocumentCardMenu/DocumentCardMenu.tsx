import { Button, Popover } from "antd";
import { Ellipsis } from "lucide-react";

import { DocumentCardMenuPanel } from "./DocumentCardMenuPanel";
import type { DocumentCardMenuProps } from "../../../DocumentsPage.types";

const ICON_SIZE = 16;
const MENU_LABEL = "More actions";

// The overflow menu on a card: Archive or Restore, Duplicate, Delete. The same actions are icon buttons in the modal.
export const DocumentCardMenu = (props: DocumentCardMenuProps) => {
  const { entry, onDuplicated } = props;

  return (
    <Popover
      trigger="click"
      placement="bottomRight"
      arrow={false}
      content={<DocumentCardMenuPanel entry={entry} onDuplicated={onDuplicated} />}
    >
      <Button type="text" size="small" aria-label={MENU_LABEL} icon={<Ellipsis size={ICON_SIZE} />} />
    </Popover>
  );
};
