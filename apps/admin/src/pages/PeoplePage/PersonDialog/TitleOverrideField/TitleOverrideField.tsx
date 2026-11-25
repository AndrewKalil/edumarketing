import { FormControlLabel, Input } from "@kalortech/shared-components";
import { Button } from "antd";

import { PERSON_DIALOG_COPY } from "../PersonDialog.constants";
import { useTitleOverrideField } from "./TitleOverrideField.hooks";
import type { TitleOverrideFieldProps } from "./TitleOverrideField.types";

// The title visitors read. It starts as the automatic one (from role and gender); typing a different one overrides it.
export const TitleOverrideField = (props: TitleOverrideFieldProps) => {
  const { inputId, value, error, hasOverride, onChange, onBlur, onUseAutomaticHandler } = useTitleOverrideField(props);

  return (
    <FormControlLabel label={PERSON_DIALOG_COPY.titleLabel} name={inputId} layout="vertical">
      <Input id={inputId} name={inputId} value={value} error={error} onChange={onChange} onBlur={onBlur} />
      {hasOverride && (
        <Button type="link" size="small" className="px-0" onClick={onUseAutomaticHandler}>
          {PERSON_DIALOG_COPY.useAutomaticTitle}
        </Button>
      )}
    </FormControlLabel>
  );
};
