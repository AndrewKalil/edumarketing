import { FormControlLabel, Input, Select, Switch } from "@kalortech/shared-components";
import type { LunchItemKind } from "@edumarketing/domain";

import { ImageAspectRatio, ImageInput, ImageInputVariant } from "~components";

import {
  LUNCH_ITEM_DESCRIPTION_ROWS,
  LUNCH_ITEM_FORM_COPY,
  LUNCH_ITEM_FORM_FIELDS,
  LUNCH_ITEM_KIND_OPTIONS,
} from "./LunchItemFormFields.constants";
import type { LunchItemFormFieldsProps } from "./LunchItemFormFields.types";

// Every field of one food item. Nothing is saved from here: the drawer's Save button stores them all at once.
export const LunchItemFormFields = (props: LunchItemFormFieldsProps) => {
  const { values, errors, dayOptions, onChange, onImageChange } = props;
  const { name, kind, price, isSpecial, dietaryTags, description, weekday, imageMediaId } = values;

  return (
    <div className="flex flex-col gap-5">
      <ImageInput
        label={LUNCH_ITEM_FORM_COPY.photo}
        name={LUNCH_ITEM_FORM_FIELDS.imageMediaId}
        value={imageMediaId}
        aspectRatio={ImageAspectRatio.Wide}
        variant={ImageInputVariant.Compact}
        onChange={onImageChange}
      />
      <FormControlLabel label={LUNCH_ITEM_FORM_COPY.name} name={LUNCH_ITEM_FORM_FIELDS.name} required layout="vertical">
        <Input
          id={LUNCH_ITEM_FORM_FIELDS.name}
          name={LUNCH_ITEM_FORM_FIELDS.name}
          value={name}
          error={errors.name}
          onChange={onChange}
        />
      </FormControlLabel>
      <div className="grid grid-cols-2 gap-4">
        <FormControlLabel label={LUNCH_ITEM_FORM_COPY.kind} name={LUNCH_ITEM_FORM_FIELDS.kind} layout="vertical">
          <Select<LunchItemKind>
            id={LUNCH_ITEM_FORM_FIELDS.kind}
            name={LUNCH_ITEM_FORM_FIELDS.kind}
            value={kind}
            options={LUNCH_ITEM_KIND_OPTIONS}
            onChange={onChange}
          />
        </FormControlLabel>
        <FormControlLabel label={LUNCH_ITEM_FORM_COPY.price} name={LUNCH_ITEM_FORM_FIELDS.price} layout="vertical">
          <Input
            id={LUNCH_ITEM_FORM_FIELDS.price}
            name={LUNCH_ITEM_FORM_FIELDS.price}
            type="number"
            value={price}
            error={errors.price}
            onChange={onChange}
          />
        </FormControlLabel>
      </div>
      <FormControlLabel label={LUNCH_ITEM_FORM_COPY.day} name={LUNCH_ITEM_FORM_FIELDS.weekday} layout="vertical">
        <Select<number>
          id={LUNCH_ITEM_FORM_FIELDS.weekday}
          name={LUNCH_ITEM_FORM_FIELDS.weekday}
          value={weekday}
          options={dayOptions}
          onChange={onChange}
        />
      </FormControlLabel>
      <FormControlLabel label={LUNCH_ITEM_FORM_COPY.special} name={LUNCH_ITEM_FORM_FIELDS.isSpecial} layout="vertical">
        <Switch
          id={LUNCH_ITEM_FORM_FIELDS.isSpecial}
          name={LUNCH_ITEM_FORM_FIELDS.isSpecial}
          value={isSpecial}
          onChange={onChange}
        />
      </FormControlLabel>
      <FormControlLabel
        label={LUNCH_ITEM_FORM_COPY.dietaryTags}
        name={LUNCH_ITEM_FORM_FIELDS.dietaryTags}
        layout="vertical"
      >
        <Select<string[]>
          id={LUNCH_ITEM_FORM_FIELDS.dietaryTags}
          name={LUNCH_ITEM_FORM_FIELDS.dietaryTags}
          mode="tags"
          value={dietaryTags}
          placeholder={LUNCH_ITEM_FORM_COPY.dietaryTagsPlaceholder}
          open={false}
          onChange={onChange}
        />
      </FormControlLabel>
      <FormControlLabel
        label={LUNCH_ITEM_FORM_COPY.description}
        name={LUNCH_ITEM_FORM_FIELDS.description}
        layout="vertical"
      >
        <Input.TextArea
          id={LUNCH_ITEM_FORM_FIELDS.description}
          name={LUNCH_ITEM_FORM_FIELDS.description}
          value={description}
          rows={LUNCH_ITEM_DESCRIPTION_ROWS}
          onChange={onChange}
        />
      </FormControlLabel>
    </div>
  );
};
