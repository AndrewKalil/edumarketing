import { useEffect } from "react";
import { usePageTitle } from "@kalortech/shared-components";

// Each screen names itself once; the top bar breadcrumb and the document title follow.
export const useSetPageTitle = (title: string) => {
  const { setPageTitle } = usePageTitle();

  useEffect(() => {
    setPageTitle(title);
  }, [setPageTitle, title]);
};
