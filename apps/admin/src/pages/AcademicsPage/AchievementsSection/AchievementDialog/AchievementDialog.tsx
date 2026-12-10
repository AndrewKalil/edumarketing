import { Modal } from "antd";

import { DialogDoneFooter, TextAreaField, TextField } from "~components";
import { ACHIEVEMENTS_TABLE, AchievementField } from "~services";

import {
  ACHIEVEMENT_DESCRIPTION_ROWS,
  ACHIEVEMENT_DIALOG_COPY,
  ACHIEVEMENT_DIALOG_MAX_WIDTH,
} from "./AchievementDialog.constants";
import { useAchievementDialog } from "./AchievementDialog.hooks";
import { AchievementDialogHeader } from "./AchievementDialogHeader";
import { AchievementFeaturedField } from "./AchievementFeaturedField";
import { AchievementPhotoField } from "./AchievementPhotoField";
import { NewAchievementForm } from "./NewAchievementForm";
import { YearLabelField } from "./YearLabelField";
import type { AchievementDialogProps } from "./AchievementDialog.types";

// One achievement, edited without leaving the list. Every field autosaves into my draft, so the only button is Done.
export const AchievementDialog = (props: AchievementDialogProps) => {
  const { entry, isCreating, isNewAchievement, onClose, onCreate, onRestore } = props;
  const { achievementId, yearSuggestions, featuredCount, featuredMax, isFeaturedBlocked, onArchiveHandler, onDeleteHandler } =
    useAchievementDialog(props);

  return (
    <Modal
      open={entry !== null || isCreating}
      destroyOnHidden
      width={ACHIEVEMENT_DIALOG_MAX_WIDTH}
      className="achievement-dialog"
      title={
        <AchievementDialogHeader
          entry={entry}
          isNewAchievement={isNewAchievement}
          onArchive={onArchiveHandler}
          onRestore={onRestore}
          onDelete={onDeleteHandler}
        />
      }
      onCancel={onClose}
      footer={<DialogDoneFooter onDone={onClose} />}
    >
      {entry === null && isCreating && <NewAchievementForm suggestions={yearSuggestions} onCreate={onCreate} />}
      {entry && (
        <div key={achievementId} className="flex min-w-0 flex-col gap-5">
          <TextField
            label={ACHIEVEMENT_DIALOG_COPY.titleLabel}
            tableName={ACHIEVEMENTS_TABLE}
            rowId={entry.id}
            field={AchievementField.Title}
            inputId={`achievement-${entry.id}-${AchievementField.Title}`}
            effectiveValue={entry.title}
            placeholder={ACHIEVEMENT_DIALOG_COPY.titlePlaceholder}
            isRequired
          />
          <YearLabelField achievement={entry} suggestions={yearSuggestions} />
          <TextAreaField
            label={ACHIEVEMENT_DIALOG_COPY.descriptionLabel}
            tableName={ACHIEVEMENTS_TABLE}
            rowId={entry.id}
            field={AchievementField.Description}
            inputId={`achievement-${entry.id}-${AchievementField.Description}`}
            effectiveValue={entry.description}
            placeholder={ACHIEVEMENT_DIALOG_COPY.descriptionPlaceholder}
            rows={ACHIEVEMENT_DESCRIPTION_ROWS}
          />
          <AchievementPhotoField achievement={entry} />
          <AchievementFeaturedField
            achievement={entry}
            featuredCount={featuredCount}
            featuredMax={featuredMax}
            isBlocked={isFeaturedBlocked}
          />
        </div>
      )}
    </Modal>
  );
};
