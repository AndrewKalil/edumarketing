import { boolean, object, string } from "yup";

export const IMAGE_ALT_FORM_COPY = {
  altLabel: "Describe the photo",
  altPlaceholder: "For example: Grade 3 students planting a garden",
  altHelp: "Screen readers read this to people who cannot see the photo.",
  altRequired: "Describe the photo, or mark it as decorative.",
  decorativeLabel: "This photo is only decoration",
  smallPhoto: "This photo is small and may look blurry. A larger photo works better.",
  confirm: "Use this photo",
  cancel: "Cancel",
};

export const IMAGE_ALT_FORM_INITIAL_VALUES = { altText: "", isDecorative: false };

export const IMAGE_ALT_FORM_SCHEMA = object({
  isDecorative: boolean().required(),
  altText: string().when("isDecorative", {
    is: false,
    then: (schema) => schema.trim().required(IMAGE_ALT_FORM_COPY.altRequired),
  }),
});
