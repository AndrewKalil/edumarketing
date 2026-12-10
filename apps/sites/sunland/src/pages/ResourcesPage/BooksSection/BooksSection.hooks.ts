import { useCallback, useState } from "react";

import { ALL_GRADES_VALUE } from "./BooksSection.constants";

export const useBooksSection = () => {
  const [selectedGrade, setSelectedGrade] = useState(ALL_GRADES_VALUE);

  const onSelectGradeHandler = useCallback((gradeId: string) => setSelectedGrade(gradeId), []);

  return { selectedGrade, onSelectGradeHandler };
};
