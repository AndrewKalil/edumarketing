import { useCallback, useMemo, useState } from "react";

import type { CopyMaterialsDialogProps, CopyTargetOption } from "./CopyMaterialsDialog.types";

// Every other taught grade starts ticked.
export const useCopyMaterialsDialog = (props: CopyMaterialsDialogProps) => {
  const { targets, onConfirm } = props;
  const options = useMemo<CopyTargetOption[]>(
    () => targets.map((target) => ({ value: target.row.id, label: target.grade.title })),
    [targets],
  );
  const [checkedRowIds, setCheckedRowIds] = useState<string[]>(() => targets.map((target) => target.row.id));

  const onConfirmHandler = useCallback(() => onConfirm(checkedRowIds), [onConfirm, checkedRowIds]);

  return { options, checkedRowIds, onCheckedChangeHandler: setCheckedRowIds, onConfirmHandler };
};
