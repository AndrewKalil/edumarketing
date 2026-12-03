import type { PaymentMethod, SchoolDocument } from "~services";

export interface FeesAndFormsProps {
  forms: SchoolDocument[];
  paymentMethods: PaymentMethod[];
}
