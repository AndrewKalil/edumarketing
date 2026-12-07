import { FormControlLabel, Input, Switch } from "@kalortech/shared-components";
import { Alert, Button } from "antd";
import cn from "classnames";

import { ImageInputVariant } from "../ImageField.types";
import { IMAGE_ALT_FORM_COPY } from "./ImageAltForm.constants";
import { useImageAltForm } from "./ImageAltForm.hooks";
import type { ImageAltFormProps } from "./ImageAltForm.types";

// Shown after the upload: the media row is only created once the photo has a description (or is decorative).
export const ImageAltForm = (props: ImageAltFormProps) => {
  const { pendingImage, aspectRatio, variant, isSaving, allowDecorative, onConfirm, onCancel } = props;
  const { values, errors, onChange, handleSubmit } = useImageAltForm({ onConfirm });
  const { altText, isDecorative } = values;
  const { altText: altTextError } = errors;
  const isLogo = variant === ImageInputVariant.Logo;

  return (
    <form className="flex flex-col gap-3" noValidate onSubmit={handleSubmit}>
      <img
        src={pendingImage.previewUrl}
        alt=""
        className={cn(
          "rounded-lg opacity-70",
          isLogo ? "object-contain" : "object-cover",
          variant === ImageInputVariant.Wide ? "w-full" : "w-28",
        )}
        style={{ aspectRatio }}
      />
      {pendingImage.isSmall && !isLogo && <Alert type="warning" showIcon title={IMAGE_ALT_FORM_COPY.smallPhoto} />}
      {!isDecorative && (
        <FormControlLabel label={IMAGE_ALT_FORM_COPY.altLabel} name="altText">
          <Input
            id="altText"
            aria-describedby="altTextHelp"
            name="altText"
            value={altText}
            error={altTextError}
            placeholder={IMAGE_ALT_FORM_COPY.altPlaceholder}
            onChange={onChange}
          />
        </FormControlLabel>
      )}
      {!isDecorative && (
        <p id="altTextHelp" className="text-sm">
          {IMAGE_ALT_FORM_COPY.altHelp}
        </p>
      )}
      {allowDecorative && (
        <FormControlLabel label={IMAGE_ALT_FORM_COPY.decorativeLabel} name="isDecorative">
          <Switch id="isDecorative" name="isDecorative" value={isDecorative} onChange={onChange} />
        </FormControlLabel>
      )}
      <div className="flex gap-2">
        <Button type="primary" htmlType="submit" loading={isSaving}>
          {IMAGE_ALT_FORM_COPY.confirm}
        </Button>
        <Button onClick={onCancel}>{IMAGE_ALT_FORM_COPY.cancel}</Button>
      </div>
    </form>
  );
};
