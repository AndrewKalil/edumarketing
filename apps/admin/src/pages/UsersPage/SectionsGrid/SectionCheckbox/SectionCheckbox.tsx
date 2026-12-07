import { useCallback } from "react";
import { Checkbox } from "antd";

import type { SectionCheckboxProps } from "./SectionCheckbox.types";

export const SectionCheckbox = (props: SectionCheckboxProps) => {
  const { section, label, isChecked, onToggle } = props;

  const onChangeHandler = useCallback(() => onToggle(section), [onToggle, section]);

  return (
    <Checkbox checked={isChecked} onChange={onChangeHandler}>
      {label}
    </Checkbox>
  );
};
