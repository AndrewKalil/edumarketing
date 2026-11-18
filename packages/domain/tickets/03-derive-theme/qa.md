# Ticket 03 — QA checklist

- [ ] All eight §16.6 fixtures return `problems: []`
- [ ] Sunland with its overrides returns the approved palette and input border `#8E9490`
- [ ] `#4FA3E0`, `#F2C200` and `#FFFFFF` report `isSevere: true`
- [ ] `#111111` yields a neutral grey accent
- [ ] 500 random inputs: every contrast pair meets its minimum
- [ ] A failing override shows up in `problems` with its ratio
- [ ] The TS output equals the reference `theme.js` output for the eight fixtures
- [ ] Same input twice gives byte-identical `toCssVariables` output
- [ ] `toAntdTheme` output passes antd's `ConfigProvider` type check in the admin app
- [ ] Putting a hex literal in a component stylesheet fails `stylelint` (`color-no-hex`)
- [ ] `lint`, `typecheck` and coverage thresholds (100% on `src/theme`) pass
- [ ] Visual spot check: generated tokens for navy+red, maroon+gold and light blue match `sunland-design-pdfs/04_theming/`
