import { useCallback } from "react";

import { AutosaveMode, useAutosaveField, useSetWelcome } from "~hooks";
import { ANNOUNCEMENTS_TABLE, AnnouncementField } from "~services";
import type { WelcomeAnnouncementRef } from "~hooks";

import { COMPOSER_PHOTO_FIELD_ID } from "./ComposerAddBar.constants";

export const useComposerAddBar = (options: {
  announcementId: string;
  isPinned: boolean;
  isWelcome: boolean;
  currentWelcome: WelcomeAnnouncementRef | null;
}) => {
  const { announcementId, isPinned, isWelcome, currentWelcome } = options;
  const { onSetWelcomeHandler } = useSetWelcome();
  const { value, onChange } = useAutosaveField<boolean>({
    tableName: ANNOUNCEMENTS_TABLE,
    rowId: announcementId,
    field: AnnouncementField.IsPinned,
    effectiveValue: isPinned,
    mode: AutosaveMode.Change,
  });

  const onPinHandler = useCallback(() => onChange({ target: { value: !value } }), [onChange, value]);

  const onWelcomeHandler = useCallback(
    () => onSetWelcomeHandler({ announcementId, isWelcome: !isWelcome, current: currentWelcome }),
    [onSetWelcomeHandler, announcementId, isWelcome, currentWelcome],
  );

  // With no photo yet this opens the file picker; with one it brings the photo into view.
  const onPhotoHandler = useCallback(() => {
    const photoField = document.getElementById(COMPOSER_PHOTO_FIELD_ID);
    photoField?.scrollIntoView({ block: "nearest" });
    photoField?.click();
  }, []);

  return { isPinned: value, onPinHandler, onWelcomeHandler, onPhotoHandler };
};
