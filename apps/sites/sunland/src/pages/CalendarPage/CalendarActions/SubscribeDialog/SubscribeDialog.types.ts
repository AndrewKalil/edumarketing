import type { RefObject } from "react";

import type { SubscribeLinks } from "../CalendarActions.types";

export interface SubscribeDialogProps {
  dialogRef: RefObject<HTMLDialogElement | null>;
  links: SubscribeLinks;
}
