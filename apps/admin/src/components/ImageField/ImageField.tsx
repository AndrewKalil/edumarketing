import { useImageField } from "./ImageField.hooks";
import { ImageInput } from "./ImageInput";
import type { ImageFieldProps } from "./ImageField.types";

// The autosaved photo field: ImageInput bound to a draft column.
export const ImageField = (props: ImageFieldProps) => {
  const { label, tableName, rowId, field, effectiveValue, aspectRatio, variant, allowDecorative, isReadOnly } = props;
  const { mediaId, onChange } = useImageField({ tableName, rowId, field, effectiveValue });

  return (
    <ImageInput
      label={label}
      name={field}
      value={mediaId}
      aspectRatio={aspectRatio}
      variant={variant}
      allowDecorative={allowDecorative}
      isReadOnly={isReadOnly}
      onChange={onChange}
    />
  );
};
