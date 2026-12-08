import { Button, Dropdown } from "antd";
import { EyeOff, MoreHorizontal } from "lucide-react";

import { DivisionAvatar, DivisionAvatarSize } from "../../DivisionAvatar";
import { DIVISION_ICON_SIZE, DIVISIONS_COPY } from "../../DivisionsSection.constants";
import { useDivisionListRow } from "./DivisionListRow.hooks";
import type { DivisionListRowProps } from "./DivisionListRow.types";

// One division on a phone: indented under its parent, tap to edit, ⋯ to add around it.
export const DivisionListRow = (props: DivisionListRowProps) => {
  const { item } = props;
  const { division, leader, photoMediaId } = item.view;
  const { menuItems, indent, onEditHandler, onMenuClickHandler } = useDivisionListRow(props);

  return (
    <li className="flex min-h-16 items-center gap-2 border-0 border-t border-solid border-[color:var(--color-line)] first:border-t-0" style={{ paddingInlineStart: indent }}>
      <button
        type="button"
        className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 border-0 border-l-2 border-solid border-[color:var(--color-line)] bg-transparent py-2 pl-3 text-left"
        onClick={onEditHandler}
      >
        <DivisionAvatar name={leader?.name ?? null} imageMediaId={photoMediaId} size={DivisionAvatarSize.Row} />
        <span className="flex min-w-0 flex-col">
          <span className="truncate text-sm font-semibold text-[color:var(--color-ink)]">{division.name}</span>
          {leader ? (
            <span className="truncate text-xs text-[color:var(--color-muted)]">{leader.name}</span>
          ) : (
            <span className="text-xs font-medium text-[color:var(--color-warning)]">{DIVISIONS_COPY.needsLeader}</span>
          )}
        </span>
        {!division.showOnSite && <EyeOff size={DIVISION_ICON_SIZE} aria-label={DIVISIONS_COPY.hidden} className="shrink-0 text-[color:var(--color-muted)]" />}
      </button>
      <Dropdown menu={{ items: menuItems, onClick: onMenuClickHandler }} trigger={["click"]}>
        <Button type="text" aria-label={DIVISIONS_COPY.moreActions(division.name)} icon={<MoreHorizontal size={DIVISION_ICON_SIZE} aria-hidden="true" />} />
      </Dropdown>
    </li>
  );
};
