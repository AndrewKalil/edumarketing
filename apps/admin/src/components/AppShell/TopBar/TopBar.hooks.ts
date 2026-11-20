import { useLocation } from "react-router-dom";

import { SchoolRoutePath } from "~constants";

// The review screen has its own actions in the topbar, so the "Review changes" button and the save
// status (which would only say "All changes saved") step aside while it is open.
export const useTopBar = () => {
  const { pathname } = useLocation();
  const isReviewPage = pathname.split("/").filter(Boolean).pop() === `${SchoolRoutePath.Review}`;

  return { isReviewPage };
};
