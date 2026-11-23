import { UNIFORMS_STRIP_COPY } from "../UniformsPage.constants";
import { useUniformsStrip } from "./UniformsStrip.hooks";
import { UniformsStripItem, UniformsStripTone } from "./UniformsStripItem";
import type { UniformsStripProps } from "./UniformsStrip.types";

// The two website fields that live elsewhere but show with the uniforms: the supplier note (Page text) and the
// full uniform guide (Documents). Read-only here; each has a link to where it is edited.
export const UniformsStrip = (props: UniformsStripProps) => {
  const { guideDocument } = props;
  const { pageTextPath, documentsPath } = useUniformsStrip();
  const hasGuide = guideDocument !== null;

  return (
    <section className="flex flex-wrap items-center gap-x-8 gap-y-2 rounded-lg border border-solid border-[color:var(--color-line)] bg-[color:var(--color-white)] px-4 py-3">
      <UniformsStripItem
        title={UNIFORMS_STRIP_COPY.supplierTitle}
        status={UNIFORMS_STRIP_COPY.supplierStatus}
        linkText={UNIFORMS_STRIP_COPY.supplierLink}
        linkLabel={UNIFORMS_STRIP_COPY.supplierLinkLabel}
        linkPath={pageTextPath}
      />
      <UniformsStripItem
        title={UNIFORMS_STRIP_COPY.guideTitle}
        status={guideDocument?.name ?? UNIFORMS_STRIP_COPY.guideNone}
        linkText={hasGuide ? UNIFORMS_STRIP_COPY.guideLink : UNIFORMS_STRIP_COPY.guideUploadLink}
        linkLabel={hasGuide ? UNIFORMS_STRIP_COPY.guideLinkLabel : UNIFORMS_STRIP_COPY.guideUploadLinkLabel}
        linkPath={documentsPath}
        tone={hasGuide ? UniformsStripTone.Set : UniformsStripTone.Unset}
      />
    </section>
  );
};
