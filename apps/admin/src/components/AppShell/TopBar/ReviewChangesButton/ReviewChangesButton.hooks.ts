import { useCallback } from "react";
import { useNavigate } from "react-router-dom";

import { SchoolRoutePath } from "~constants";
import { useDraftStatus } from "~providers";

export const useReviewChangesButton = () => {
  const navigate = useNavigate();
  const { pendingCount } = useDraftStatus();

  const onClickHandler = useCallback(() => {
    navigate(SchoolRoutePath.Review);
  }, [navigate]);

  return { pendingCount, onClickHandler };
};
