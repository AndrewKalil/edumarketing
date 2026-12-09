import ui from "~styles/ui.module.scss";

import { GradeRow } from "../GradeRow";
import type { GradeListProps } from "./GradeList.types";

export const GradeList = (props: GradeListProps) => {
  const { grades } = props;

  if (grades.length === 0) return null;

  return (
    <ul className={ui.rows}>
      {grades.map((grade) => (
        <GradeRow grade={grade} key={grade.id} />
      ))}
    </ul>
  );
};
