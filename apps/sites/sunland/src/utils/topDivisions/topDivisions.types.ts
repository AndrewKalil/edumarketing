import type { DivisionTreeSource } from "@edumarketing/domain";

export interface AnchorDivisionSource extends DivisionTreeSource {
  name: string;
}

export interface VisibleGradeSource {
  divisionId: string;
  sortOrder: number;
}

export interface VisibleGradesParams<TGrade extends VisibleGradeSource> {
  divisions: DivisionTreeSource[];
  grades: TGrade[];
}
