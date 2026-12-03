import { useCallback, useState } from "react";

import { SITE_URL } from "~constants";
import { useSchool } from "~providers";

import { getCalendarData } from "../../CalendarPage.utils";

export const usePdfDownload = (onDone: () => void) => {
  const school = useSchool();
  const [isBusy, setIsBusy] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);

  const onDownloadHandler = useCallback(async () => {
    setIsBusy(true);
    setHasFailed(false);
    try {
      // The PDF code is fetched only now, so the page itself stays light. The dates are read fresh.
      const [{ downloadCalendarPdf }, data] = await Promise.all([import("../calendarPdf"), getCalendarData()]);
      await downloadCalendarPdf({ school, data, now: new Date(), siteUrl: SITE_URL || window.location.origin });
    } catch (error) {
       
      console.error("calendar PDF failed", error);
      setHasFailed(true);
    } finally {
      setIsBusy(false);
      onDone();
    }
  }, [school, onDone]);

  return { isBusy, hasFailed, onDownloadHandler };
};
