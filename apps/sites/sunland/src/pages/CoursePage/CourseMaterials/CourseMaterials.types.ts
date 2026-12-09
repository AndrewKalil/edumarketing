import type { MaterialsTab } from "../CoursePage.types";

export interface CourseMaterialsProps {
  tabs: MaterialsTab[];
  isShared: boolean;
}

export interface NextTabParams {
  key: string;
  index: number;
  count: number;
}
