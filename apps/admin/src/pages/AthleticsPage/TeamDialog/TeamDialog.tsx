import { Button, Modal } from "antd";

import { TEAM_DIALOG_COPY, TEAM_DIALOG_MAX_WIDTH } from "./TeamDialog.constants";
import { useTeamDialog } from "./TeamDialog.hooks";
import { TeamDialogHeader } from "./TeamDialogHeader";
import { TeamFields } from "./TeamFields";
import { TeamWebsitePreview } from "./TeamWebsitePreview";
import type { TeamDialogProps } from "./TeamDialog.types";

// One team, edited without leaving the board. Every field autosaves into my draft, so the only button is Done.
export const TeamDialog = (props: TeamDialogProps) => {
  const { entry, coaches, isNewTeam, onClose, onRestore } = props;
  const { teamId, onAfterOpenChangeHandler, onArchiveHandler, onDeleteHandler } = useTeamDialog(props);

  return (
    <Modal
      open={entry !== null}
      destroyOnHidden
      width={TEAM_DIALOG_MAX_WIDTH}
      className="team-dialog"
      title={
        entry && (
          <TeamDialogHeader
            entry={entry}
            isNewTeam={isNewTeam}
            onArchive={onArchiveHandler}
            onRestore={onRestore}
            onDelete={onDeleteHandler}
          />
        )
      }
      afterOpenChange={onAfterOpenChangeHandler}
      onCancel={onClose}
      footer={
        <Button type="primary" onClick={onClose}>
          {TEAM_DIALOG_COPY.done}
        </Button>
      }
    >
      {entry && (
        <div key={teamId} className="grid grid-cols-1 gap-5 md:grid-cols-[minmax(0,1fr)_16rem]">
          <div className="order-2 flex min-w-0 flex-col gap-5 md:order-1">
            <TeamFields team={entry} coaches={coaches} />
          </div>
          <div className="order-1 md:order-2">
            <TeamWebsitePreview team={entry} />
          </div>
        </div>
      )}
    </Modal>
  );
};
