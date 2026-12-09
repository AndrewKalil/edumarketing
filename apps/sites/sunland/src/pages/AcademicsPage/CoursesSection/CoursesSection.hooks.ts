import { useCallback, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import type { ChangeEvent, MouseEvent } from "react";

import { AcademicsSearchParam } from "~constants";
import { useIsHydrated } from "~hooks";

import { getCourseListView } from "./CoursesSection.utils";
import type { CourseCatalog } from "../AcademicsPage.types";

// The filters live in the address (?grade=, ?subject=). The pre-rendered page has none, so they
// apply only after hydration.
export const useCourseFilters = (catalog: CourseCatalog) => {
  const isHydrated = useIsHydrated();
  const [searchParams, setSearchParams] = useSearchParams();
  const gradeId = isHydrated ? searchParams.get(AcademicsSearchParam.Grade) : null;
  const subjectId = isHydrated ? searchParams.get(AcademicsSearchParam.Subject) : null;

  const view = useMemo(() => getCourseListView({ catalog, gradeId, subjectId }), [catalog, gradeId, subjectId]);

  const setParam = useCallback(
    (name: AcademicsSearchParam, value: string) =>
      setSearchParams(
        (previous) => {
          const next = new URLSearchParams(previous);
          if (value) next.set(name, value);
          else next.delete(name);
          return next;
        },
        { replace: true, preventScrollReset: true },
      ),
    [setSearchParams],
  );

  const onGradeChangeHandler = useCallback(
    (event: ChangeEvent<HTMLSelectElement>) => setParam(AcademicsSearchParam.Grade, event.target.value),
    [setParam],
  );

  const onSubjectChangeHandler = useCallback(
    (event: ChangeEvent<HTMLSelectElement>) => setParam(AcademicsSearchParam.Subject, event.target.value),
    [setParam],
  );

  const onSubjectClickHandler = useCallback(
    (event: MouseEvent<HTMLButtonElement>) => setParam(AcademicsSearchParam.Subject, event.currentTarget.value),
    [setParam],
  );

  return { view, onGradeChangeHandler, onSubjectChangeHandler, onSubjectClickHandler };
};
