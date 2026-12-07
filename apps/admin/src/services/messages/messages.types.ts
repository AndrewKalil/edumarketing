export interface Message {
  id: string;
  schoolId: string;
  name: string;
  email: string;
  phone: string | null;
  topic: string;
  body: string;
  wasEmailed: boolean;
  readAt: string | null;
  createdAt: string;
}

export enum MessageFilter {
  Unhandled = "unhandled",
  Handled = "handled",
  All = "all",
}
