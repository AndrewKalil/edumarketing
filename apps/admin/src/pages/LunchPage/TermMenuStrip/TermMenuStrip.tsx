import { TermMenuButton } from "./TermMenuButton";
import { TERM_MENU_COPY } from "./TermMenuStrip.constants";
import type { TermMenuStripProps } from "./TermMenuStrip.types";

// The term lunch menu PDFs under the week summary. Hidden when the school has none.
export const TermMenuStrip = (props: TermMenuStripProps) => {
  const { menus, onOpen } = props;

  if (menus.length === 0) return null;

  return (
    <section className="flex flex-wrap items-center gap-2" aria-label={TERM_MENU_COPY.title}>
      <span className="text-sm font-semibold text-[color:var(--color-primary)]">{TERM_MENU_COPY.title}</span>
      {menus.map((entry) => (
        <TermMenuButton key={entry.document.id} entry={entry} onOpen={onOpen} />
      ))}
    </section>
  );
};
