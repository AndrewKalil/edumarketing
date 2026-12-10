# Technical implementation (paths under `apps/sites/sunland/src/`)

- `services/documents/documents.types.ts`: add `mimeType: string` (the view already returns `mime_type`).
- `services/documents/documents.constants.ts`: add `IMAGE_MIME_TYPES = ["image/jpeg", "image/png", "image/webp"]`.
- `utils/isImageDocument/` (new util folder with `index.ts`): `isImageDocument(document: SchoolDocument): boolean`.
- `constants/copy/resources.ts`: delete `LUNCH_COPY.price`; add `photoLinkLabel: "Open the full menu"` for the link's accessible name.
- `pages/ResourcesPage/LunchSection/LunchSection.tsx`: delete the price `<p>`. Compute before `return`: `menuPhoto = menuDocument && isImageDocument(menuDocument) ? menuDocument : null`, `menuPdf = menuDocument && !menuPhoto ? menuDocument : null`. Right column: `lunchWeek ? <LunchMenu/> : menuPhoto ? <LunchMenuPhoto/> : <EmptyNote/>`. Left column renders only when `menuPdf` exists.
- `pages/ResourcesPage/LunchMenuPhoto/` (new sibling folder: `LunchMenuPhoto.tsx`, `.types.ts`, `.module.scss`, `index.ts`): `<a href target="_blank" rel="noopener">` wrapping `<img src={getDocumentUrl(filePath)} alt={name} loading="lazy">`. SCSS with `@apply`: `w-full h-auto rounded-[var(--radius-md)]`, thin `--color-line` border; no hex values.
- `LunchSection.module.scss`: when the left column is absent the grid is one column; use `:only-child` or render a single column variant.
- Pre-render: the page already loads documents in `getResourcesPageData`; no loader change.

```
pnpm --filter sunland typecheck
npx eslint --fix <each changed file>
```
