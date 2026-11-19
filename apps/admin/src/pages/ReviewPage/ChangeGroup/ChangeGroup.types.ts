import type { ChangeGroup as ChangeGroupData } from "@edumarketing/domain";

import type { ChangeRowShared } from "../ChangeRow";

export interface ChangeGroupProps {
  group: ChangeGroupData;
  shared: ChangeRowShared;
}
