import { ABOUT_PAGE_COPY } from "../AboutPage.constants";

// How placeholders look on the website.
export const AboutInfoStrip = () => (
    <section className="flex flex-wrap items-center gap-x-6 gap-y-1 rounded-lg border border-solid border-[color:var(--color-line)] bg-[color:var(--color-white)] px-4 py-3 text-sm text-[color:var(--color-ink-2)]">
      <span className="text-[color:var(--color-muted)]">{ABOUT_PAGE_COPY.stripPlaceholder}</span>
    </section>
  );
