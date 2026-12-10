# Technical implementation

- `PublicDivision` gets `divisionImagePath`, `divisionImageAlt`, `divisionImagePosition`.
- `AcademicsPage.tsx`: photo from `section.division`, `isReversed={index % 2 === 1}`; remove `ACADEMICS_PHOTO` and the `lede` from `constants/copy/academics.ts` and the page.
- `DivisionSection.tsx`: photo and text wrapped so the photo sits on the left or right at wide widths and above the text when narrow. New `.split75` in `ui.module.scss` for the reversed grid.
- About chart needs no change: `image_*` is now the leader's photo.
