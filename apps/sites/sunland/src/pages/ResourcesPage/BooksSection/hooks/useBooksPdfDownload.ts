import { useCallback, useState } from "react";

import { useSchool } from "~providers";

import type { BookGrade } from "../../ResourcesPage.types";

export const useBooksPdfDownload = (grades: BookGrade[]) => {
  const school = useSchool();
  const [isBusy, setIsBusy] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);

  const onDownloadHandler = useCallback(async () => {
    setIsBusy(true);
    setHasFailed(false);
    try {
      // The PDF code is fetched only now, so the page itself stays light.
      const { downloadBooksPdf } = await import("../booksPdf");
      await downloadBooksPdf({ school, grades, now: new Date() });
    } catch (error) {
      console.error("book lists PDF failed", error);
      setHasFailed(true);
    } finally {
      setIsBusy(false);
    }
  }, [school, grades]);

  return { isBusy, hasFailed, onDownloadHandler };
};
