# QA

- [ ] New category dialog shows Icon, Colour and a preview; the colour is preselected and differs from the colours of existing categories
- [ ] Changing the icon or colour updates the preview immediately
- [ ] Done is disabled for an empty name and for a dialog with no changes; enabled after changing only the colour
- [ ] Done writes name, icon and colour into my draft in one step; the Review and publish list shows the category change
- [ ] After publish the public `course_categories` view returns the icon and colour
- [ ] An existing category with no icon or colour opens with the default icon and Brand; closing without Done leaves it null
- [ ] Each category header on the Courses list shows its badge; a null category shows the default badge
- [ ] Renaming a category without touching icon or colour keeps them
- [ ] Undo of a category change restores the previous icon and colour
- [ ] A read-only editor cannot open the dialog
- [ ] Mobile 390px: the dialog fits, the icon popover becomes a bottom sheet, no sideways scroll
