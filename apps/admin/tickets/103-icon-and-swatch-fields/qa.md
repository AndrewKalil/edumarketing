# QA

- [ ] The trigger shows the chosen icon and its label; with no value it shows the default icon dimmed and the text "Default"
- [ ] Opening shows only school-relevant icons (no more than the domain list); the search box has focus
- [ ] Typing "math" shows Calculator; "flask" shows Flask; nonsense shows the no-match message
- [ ] One click selects an icon, closes the popover and fires `onChange` with the icon name
- [ ] Arrow keys move through the grid, Enter selects, Escape closes and focus returns to the trigger
- [ ] "Use default" clears the value
- [ ] Under 640px the picker opens as a bottom sheet and the grid is easy to tap (44px cells)
- [ ] The swatch row shows 12 swatches; Brand and Accent follow the school's colours; the selected one has a check; arrow keys move between them
- [ ] A read-only editor sees both controls but cannot open or change them
- [ ] No hex literals outside `theme-defaults.scss`; `eslint` and typecheck clean
- [ ] Mobile 390px: no sideways scroll
