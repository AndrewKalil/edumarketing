import { Link } from "react-router-dom";

import { UNIFORMS_STRIP_COPY } from "../UniformsPage.constants";
import { useUniformsStrip } from "./UniformsStrip.hooks";
import type { UniformsStripProps } from "./UniformsStrip.types";

// The two website fields that live elsewhere but show with the uniforms: the supplier note (Page text) and the
// full uniform guide (Documents). Read-only here; each has a link to where it is edited.
export const UniformsStrip = (props: UniformsStripProps) => {
  const { guideDocument } = props;
  const { pageTextPath, documentsPath } = useUniformsStrip();

  return (
    <section className="grid grid-cols-1 rounded-lg border border-solid border-[color:var(--color-line)] bg-[color:var(--color-white)] md:grid-cols-2">
      <div className="flex min-w-0 flex-col gap-1 p-4">
        <h2 className="m-0 text-sm font-semibold text-[color:var(--color-primary)]">{UNIFORMS_STRIP_COPY.supplierTitle}</h2>
        <p className="m-0 max-w-[60ch] text-sm text-[color:var(--color-ink-2)]">{UNIFORMS_STRIP_COPY.supplierHint}</p>
        <Link to={pageTextPath} className="mt-1 text-sm font-medium text-[color:var(--color-primary)] underline underline-offset-4">
          {UNIFORMS_STRIP_COPY.supplierLink}
        </Link>
      </div>
      <div className="flex min-w-0 flex-col gap-1 border-t border-solid border-[color:var(--color-line)] p-4 md:border-l md:border-t-0">
        <h2 className="m-0 text-sm font-semibold text-[color:var(--color-primary)]">{UNIFORMS_STRIP_COPY.guideTitle}</h2>
        <p className="m-0 truncate text-sm text-[color:var(--color-ink-2)]" title={guideDocument?.name}>
          {guideDocument?.name ?? UNIFORMS_STRIP_COPY.guideNone}
        </p>
        <Link to={documentsPath} className="mt-1 text-sm font-medium text-[color:var(--color-primary)] underline underline-offset-4">
          {UNIFORMS_STRIP_COPY.guideLink}
        </Link>
      </div>
    </section>
  );
};
