import { useCallback, useMemo, useState } from "react";

import type { BookGrade } from "../../ResourcesPage.types";

// Several grades can be chosen at once; choosing none means every grade.
export const useGradeSelection = (grades: BookGrade[]) => {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  // Null is the "All grades" chip, which clears the choice.
  const onToggleGradeHandler = useCallback((gradeId: string | null) => {
    if (gradeId === null) {
      setSelectedIds([]);
      return;
    }
    setSelectedIds((current) =>
      current.includes(gradeId) ? current.filter((id) => id !== gradeId) : [...current, gradeId],
    );
  }, []);

  const shownGrades = useMemo(
    () => (selectedIds.length === 0 ? grades : grades.filter(({ grade }) => selectedIds.includes(grade.id))),
    [grades, selectedIds],
  );

  return { selectedIds, shownGrades, onToggleGradeHandler };
};
