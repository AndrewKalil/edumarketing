import { usePageData } from "~hooks";
import { SCHOOL_QUERY_KEYS, getSchool } from "~services";

import { SchoolContext, UNAVAILABLE_MESSAGE } from "./SchoolProvider.constants";
import { SchoolTheme } from "./SchoolTheme";
import type { SchoolProviderProps } from "./SchoolProvider.types";

// Rendered by the root route, whose loader reads the school row.
export const SchoolProvider = (props: SchoolProviderProps) => {
  const { children } = props;
  const school = usePageData({ queryKey: SCHOOL_QUERY_KEYS.current, queryFn: getSchool, handlesFailure: true });

  if (!school) return <p className="p-8">{UNAVAILABLE_MESSAGE}</p>;

  return (
    <SchoolContext.Provider value={school}>
      <SchoolTheme school={school} />
      {children}
    </SchoolContext.Provider>
  );
};
