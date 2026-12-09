import { ImageAspectRatio, ImageField, SelectField, SwitchField, TextAreaField, TextField } from "~components";
import { COURSES_TABLE, CourseField } from "~services";

import { COURSE_PAGE_COPY, DESCRIPTION_ROWS } from "../CourseEditPage.constants";
import { CourseSheet } from "../CourseSheet";
import type { CourseDetailsCardProps } from "./CourseDetailsCard.types";

// Name, category, description, whether the website shows it, and an optional photo.
export const CourseDetailsCard = (props: CourseDetailsCardProps) => {
  const { course, categoryOptions } = props;
  const { id, name, categoryId, description, showOnSite, imageMediaId } = course;

  return (
    <CourseSheet title={COURSE_PAGE_COPY.detailsTitle}>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-[minmax(0,1fr)_280px]">
        <div className="flex min-w-0 flex-col gap-5">
          <TextField
            label={COURSE_PAGE_COPY.nameLabel}
            tableName={COURSES_TABLE}
            rowId={id}
            field={CourseField.Name}
            effectiveValue={name}
            isRequired
          />
          <SelectField<string>
            label={COURSE_PAGE_COPY.categoryLabel}
            tableName={COURSES_TABLE}
            rowId={id}
            field={CourseField.CategoryId}
            effectiveValue={categoryId || null}
            options={categoryOptions}
            isRequired
          />
          <TextAreaField
            label={COURSE_PAGE_COPY.descriptionLabel}
            tableName={COURSES_TABLE}
            rowId={id}
            field={CourseField.Description}
            effectiveValue={description}
            rows={DESCRIPTION_ROWS}
          />
          <div className="flex flex-col gap-1">
            <SwitchField
              label={COURSE_PAGE_COPY.showOnSiteLabel}
              tableName={COURSES_TABLE}
              rowId={id}
              field={CourseField.ShowOnSite}
              effectiveValue={showOnSite}
            />
            <p className="m-0 text-xs text-[color:var(--color-muted)]">{COURSE_PAGE_COPY.showOnSiteHelp}</p>
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <ImageField
            label={COURSE_PAGE_COPY.photoLabel}
            tableName={COURSES_TABLE}
            rowId={id}
            field={CourseField.ImageMediaId}
            effectiveValue={imageMediaId}
            aspectRatio={ImageAspectRatio.Wide}
          />
          <p className="m-0 text-xs text-[color:var(--color-muted)]">{COURSE_PAGE_COPY.photoHelp}</p>
        </div>
      </div>
    </CourseSheet>
  );
};
