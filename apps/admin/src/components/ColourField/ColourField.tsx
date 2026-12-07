import { useCallback } from "react";
import { ColorPicker, FormControlLabel } from "@kalortech/shared-components";

import { toHexColour } from "./ColourField.utils";
import type { ColourFieldProps } from "./ColourField.types";

export const ColourField = (props: ColourFieldProps) => {
  const { label, name, value, isReadOnly, onPick, onClose } = props;

  const onChangeHandler = useCallback(
    (event: { target: { value: string | null } }) => {
      const hex = toHexColour(event.target.value ?? "");
      if (hex) onPick(hex);
    },
    [onPick],
  );
  const onOpenChangeHandler = useCallback(
    (isOpen: boolean) => {
      if (!isOpen) onClose();
    },
    [onClose],
  );

  return (
    <FormControlLabel label={label} name={name} layout="vertical">
      <ColorPicker
        name={name}
        value={value}
        format="hex"
        disabledAlpha
        isReadonly={isReadOnly}
        onChange={onChangeHandler}
        onOpenChange={onOpenChangeHandler}
      />
    </FormControlLabel>
  );
};
