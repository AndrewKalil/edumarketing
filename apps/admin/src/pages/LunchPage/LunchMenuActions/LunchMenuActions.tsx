import { Button, Tooltip } from "antd";
import { Copy, CopyPlus, FileUp, Repeat } from "lucide-react";

import { LUNCH_PAGE_COPY } from "../LunchPage.constants";
import { LUNCH_TOP_BAR_ICON_SIZE } from "../LunchTopBarActions/LunchTopBarActions.constants";
import type { LunchMenuActionsProps } from "./LunchMenuActions.types";

// Upload, copy and repeat. Copy last week shows on an empty week; the other two on a week with a menu.
// The topbar holds these on wide screens; on a phone the page shows them above the board instead.
export const LunchMenuActions = (props: LunchMenuActionsProps) => {
  const { isEmptyWeek, canCopyLast, isWorking, canUploadMenu, onCopyLast, onCopyNext, onRepeat, onUploadMenu } = props;

  return (
    <>
      {canUploadMenu && (
        <Tooltip title={LUNCH_PAGE_COPY.uploadMenu} placement="bottomRight">
          <Button
            type="text"
            icon={<FileUp size={LUNCH_TOP_BAR_ICON_SIZE} />}
            aria-label={LUNCH_PAGE_COPY.uploadMenu}
            onClick={onUploadMenu}
          />
        </Tooltip>
      )}
      {isEmptyWeek ? (
        <Tooltip title={canCopyLast ? LUNCH_PAGE_COPY.copyLastWeek : LUNCH_PAGE_COPY.copyLastWeekUnavailable} placement="bottomRight">
          <span>
            <Button
              type="text"
              disabled={!canCopyLast || isWorking}
              icon={<Copy size={LUNCH_TOP_BAR_ICON_SIZE} />}
              aria-label={LUNCH_PAGE_COPY.copyLastWeek}
              onClick={onCopyLast}
            />
          </span>
        </Tooltip>
      ) : (
        <>
          <Tooltip title={LUNCH_PAGE_COPY.copyNextWeek} placement="bottomRight">
            <span>
              <Button
                type="text"
                disabled={isWorking}
                icon={<CopyPlus size={LUNCH_TOP_BAR_ICON_SIZE} />}
                aria-label={LUNCH_PAGE_COPY.copyNextWeek}
                onClick={onCopyNext}
              />
            </span>
          </Tooltip>
          <Tooltip title={LUNCH_PAGE_COPY.repeatWeek} placement="bottomRight">
            <span>
              <Button
                type="text"
                disabled={isWorking}
                icon={<Repeat size={LUNCH_TOP_BAR_ICON_SIZE} />}
                aria-label={LUNCH_PAGE_COPY.repeatWeek}
                onClick={onRepeat}
              />
            </span>
          </Tooltip>
        </>
      )}
    </>
  );
};
