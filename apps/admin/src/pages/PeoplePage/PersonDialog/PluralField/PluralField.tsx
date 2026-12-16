import { Checkbox } from "antd";

import { PERSON_DIALOG_COPY } from "../PersonDialog.constants";
import { usePluralField } from "./PluralField.hooks";
import type { PluralFieldProps } from "./PluralField.types";

export const PluralField = (props: PluralFieldProps) => {
  const { person } = props;
  const { onToggleHandler } = usePluralField(props);

  return (
    <Checkbox checked={person.isPlural} onChange={onToggleHandler}>
      {PERSON_DIALOG_COPY.pluralLabel}
    </Checkbox>
  );
};
