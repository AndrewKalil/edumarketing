import { useEffect, useState } from "react";

import { MIDNIGHT_MARGIN_MS } from "./useAtSchoolMidnight.constants";
import { getMillisecondsToSchoolMidnight } from "./useAtSchoolMidnight.utils";
import type { UseAtSchoolMidnightOptions } from "./useAtSchoolMidnight.types";

// Runs the callback each time a new day starts at the school, for pages left open.
export const useAtSchoolMidnight = (options: UseAtSchoolMidnightOptions) => {
  const { timezone, onMidnight } = options;
  const [day, setDay] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(
      () => {
        onMidnight();
        setDay((previous) => previous + 1);
      },
      getMillisecondsToSchoolMidnight(new Date(), timezone) + MIDNIGHT_MARGIN_MS,
    );
    return () => window.clearTimeout(timer);
  }, [timezone, onMidnight, day]);
};
