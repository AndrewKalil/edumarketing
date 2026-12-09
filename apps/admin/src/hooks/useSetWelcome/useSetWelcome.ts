import { useCallback } from "react";
import { message } from "antd";

import { ANNOUNCEMENTS_TABLE, AnnouncementField } from "~services";

import { useAutosaveList } from "../useAutosaveList";
import { SET_WELCOME_COPY } from "./useSetWelcome.constants";
import type { AutosaveFieldChange } from "../useAutosaveList";
import type { SetWelcomeOptions } from "./useSetWelcome.types";

// Marks or clears the home welcome. Marking one clears the current one in the same batch, so the
// "one welcome per school" rule never blocks a publish.
export const useSetWelcome = () => {
  const { commitAll } = useAutosaveList();

  const onSetWelcomeHandler = useCallback(
    (options: SetWelcomeOptions) => {
      const { announcementId, isWelcome, current } = options;
      const fields: AutosaveFieldChange[] = [
        {
          tableName: ANNOUNCEMENTS_TABLE,
          rowId: announcementId,
          field: AnnouncementField.IsWelcome,
          value: isWelcome,
          effectiveValue: !isWelcome,
        },
      ];
      const replaced = isWelcome && current !== null && current.id !== announcementId ? current : null;
      if (replaced !== null) {
        fields.push({
          tableName: ANNOUNCEMENTS_TABLE,
          rowId: replaced.id,
          field: AnnouncementField.IsWelcome,
          value: false,
          effectiveValue: true,
        });
      }
      commitAll(fields);
      if (replaced !== null) message.info(SET_WELCOME_COPY.replaced(replaced.title || SET_WELCOME_COPY.untitled));
    },
    [commitAll],
  );

  return { onSetWelcomeHandler };
};
