import { FormControlLabel, Input } from "@kalortech/shared-components";
import { Alert, Button, Tooltip } from "antd";
import { X } from "lucide-react";

import { BrandPreview, CardSection, ColourField } from "~components";

import { BRAND_STEP_COPY, REMOVE_ICON_SIZE } from "./BrandStep.constants";
import type { BrandStepProps } from "./BrandStep.types";

// Step 2: colours with a live preview from the same derivation the school's Settings screen uses.
export const BrandStep = (props: BrandStepProps) => {
  const { values, errors, theme, onChange, onPickPrimary, onPickAccent, onRemoveAccent, onPickerClose } = props;
  const { brandPrimary, brandAccent, wordmarkLine1, wordmarkLine2 } = values;
  const { brandPrimary: brandError, wordmarkLine1: wordmarkError } = errors;

  return (
    <CardSection title={BRAND_STEP_COPY.title} description={BRAND_STEP_COPY.description}>
      <div className="flex flex-wrap items-start gap-8">
        <ColourField
          label={BRAND_STEP_COPY.primary}
          name="brandPrimary"
          value={brandPrimary}
          isReadOnly={false}
          onPick={onPickPrimary}
          onClose={onPickerClose}
        />
        <div className="flex items-end gap-1">
          <ColourField
            label={BRAND_STEP_COPY.accent}
            name="brandAccent"
            value={brandAccent || null}
            isReadOnly={false}
            onPick={onPickAccent}
            onClose={onPickerClose}
          />
          {brandAccent ? (
            <Tooltip title={BRAND_STEP_COPY.removeAccent}>
              <Button
                type="text"
                aria-label={BRAND_STEP_COPY.removeAccent}
                icon={<X size={REMOVE_ICON_SIZE} />}
                onClick={onRemoveAccent}
              />
            </Tooltip>
          ) : null}
        </div>
      </div>
      {brandError ? <Alert type="error" showIcon title={brandError} /> : null}
      <BrandPreview tokens={theme.tokens} />
      <FormControlLabel label={BRAND_STEP_COPY.wordmarkLine1} name="wordmarkLine1" layout="vertical">
        <Input id="wordmarkLine1" name="wordmarkLine1" value={wordmarkLine1} error={wordmarkError} onChange={onChange} />
      </FormControlLabel>
      <FormControlLabel label={BRAND_STEP_COPY.wordmarkLine2} name="wordmarkLine2" layout="vertical">
        <Input id="wordmarkLine2" name="wordmarkLine2" value={wordmarkLine2} onChange={onChange} />
      </FormControlLabel>
      <p className="m-0 text-sm text-[color:var(--color-muted)]">{BRAND_STEP_COPY.crestNote}</p>
    </CardSection>
  );
};
