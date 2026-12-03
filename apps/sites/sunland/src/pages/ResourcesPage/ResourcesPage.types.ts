import type { CurrentLunchWeek, PaymentMethod, SchoolDocument, UniformGroup } from "~services";

export interface ResourcesData {
  documents: SchoolDocument[];
  uniformGroups: UniformGroup[];
  lunchWeek: CurrentLunchWeek | null;
  paymentMethods: PaymentMethod[];
}

export interface ResourcesView {
  uniformGroups: UniformGroup[];
  bookColumns: SchoolDocument[][];
  forms: SchoolDocument[];
  uniformGuide: SchoolDocument | null;
  lunchDocument: SchoolDocument | null;
  paymentMethods: PaymentMethod[];
}
