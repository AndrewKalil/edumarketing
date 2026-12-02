# Sunland site 02 — Technical implementation

## Files
`src/providers/SchoolProvider/SchoolTheme/{SchoolTheme.tsx,SchoolTheme.types.ts,SchoolTheme.utils.ts,index.ts}`, `src/styles/{globals.scss,semantic.scss}`, `tailwind.config.js`

## Rules
- `getThemeTokens(school)` returns stored tokens, else `deriveTheme(...)` from domain
- `SchoolTheme` renders the style and meta tags through the SSG library's `<Head>`, ahead of the stylesheet
- Token names and helper signatures follow `packages/domain/tickets/03-derive-theme`
- White is the token `--color-white`; fixed semantic colours live only in `semantic.scss`

## As built
- There is no SSG `<Head>`. The pre-render script writes the head, and `SchoolTheme` updates it in the browser after hydration.
- A school without a crest gets an empty icon link.
