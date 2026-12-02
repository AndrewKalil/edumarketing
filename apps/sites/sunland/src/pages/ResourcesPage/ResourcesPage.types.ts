import type { CurrentLunchWeek, SchoolDocument, UniformGroup } from "~services";

export interface ResourcesData {
  documents: SchoolDocument[];
  uniformGroups: UniformGroup[];
  lunchWeek: CurrentLunchWeek | null;
}

export interface ResourcesView {
  uniformGroups: UniformGroup[];
  bookColumns: SchoolDocument[][];
  forms: SchoolDocument[];
  uniformGuide: SchoolDocument | null;
  lunchDocument: SchoolDocument | null;
}
