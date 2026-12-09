import { useCallback } from "react";

import { AutosaveMode, useAutosaveField } from "~hooks";
import { ANNOUNCEMENTS_TABLE, AnnouncementField } from "~services";

import { COMPOSER_PHOTO_FIELD_ID } from "./ComposerAddBar.constants";

export const useComposerAddBar = (options: { announcementId: string; isPinned: boolean }) => {
  const { announcementId, isPinned } = options;
  const { value, onChange } = useAutosaveField<boolean>({
    tableName: ANNOUNCEMENTS_TABLE,
    rowId: announcementId,
    field: AnnouncementField.IsPinned,
    effectiveValue: isPinned,
    mode: AutosaveMode.Change,
  });

  const onPinHandler = useCallback(() => onChange({ target: { value: !value } }), [onChange, value]);

  // With no photo yet this opens the file picker; with one it brings the photo into view.
  const onPhotoHandler = useCallback(() => {
    const photoField = document.getElementById(COMPOSER_PHOTO_FIELD_ID);
    photoField?.scrollIntoView({ block: "nearest" });
    photoField?.click();
  }, []);

  return { isPinned: value, onPinHandler, onPhotoHandler };
};
