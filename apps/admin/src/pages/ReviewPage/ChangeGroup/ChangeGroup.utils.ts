import type { ChangeGroup } from "@edumarketing/domain";

import { getChangeRowLabel } from "~utils";

export const getChangeGroupTitle = (group: ChangeGroup): string =>
  getChangeRowLabel({ tableName: group.tableName, changes: group.changes });
