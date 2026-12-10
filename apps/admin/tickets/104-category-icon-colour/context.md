# Admin 104 — Icon and colour on course categories

## Parent
`tickets/72-courses-page/context.md`

## Why
Staff set the icon and colour of each subject area where they already manage categories: the Courses section of Academics.

## End state
- The category dialog (`pages/AcademicsPage/CoursesSection/CategoryDialog`) gains **Icon** (`IconField`) and **Colour** (`SwatchField`) under the name, label on top, plus a live **preview** of the tile as it will look on the website (badge + name). Same confirm behaviour as today: **Done** writes name, icon and colour to my draft in one change; nothing autosaves inside this dialog. Confirm is enabled when the name is filled and anything differs from the saved values.
- A **new** category preselects the next unused colour (`getNextCategoryColour` over the other categories' colours) and the default icon, so a school adding five categories gets five different colours without trying. The values are written explicitly when confirmed.
- Existing categories with null values show the default icon and colour in the dialog; Done is not required to keep them (null stays null until edited).
- Each category group header on the Courses list shows the category badge (icon on tint) before its name, so staff see what the site will show.
- The category's draft change carries `icon` and `colour`; undo, review and publish work through the existing machinery (the review list names the change "Updated category: <name>").
- Nothing school-specific: no default categories, no suggested icons per name.

## Builds on
`pages/AcademicsPage/CoursesSection/{CategoryDialog,CategoryGroup}`, `hooks/useCourseCategories`, `services/courseCategories`, `SheetGroup` (title slot), admin 103 fields. Needs backend 66, domain 31, admin 103.
