-- Icon name and colour swatch for a course category, chosen by staff.
-- Both nullable: null means "default" (BookOpen, brand), resolved by the apps.
-- The colour list mirrors CategoryColour in packages/domain/src/academics/categoryStyle.
alter table course_categories
  add column icon   text check (icon ~ '^[A-Za-z0-9]{1,40}$'),
  add column colour text check (colour in (
    'brand', 'accent', 'red', 'orange', 'amber', 'green', 'teal', 'blue', 'indigo', 'purple', 'pink', 'slate'
  ));
