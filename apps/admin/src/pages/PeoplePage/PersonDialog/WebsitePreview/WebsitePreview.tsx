import { PERSON_DIALOG_COPY } from "../PersonDialog.constants";
import { PersonPhotoField } from "../PersonPhotoField";
import { useWebsitePreview } from "./WebsitePreview.hooks";
import type { WebsitePreviewProps } from "./WebsitePreview.types";

// A live render of the public person card: it changes as gender, role, honorific or the title override change.
export const WebsitePreview = (props: WebsitePreviewProps) => {
  const { person } = props;
  const { name, title } = useWebsitePreview(props);

  return (
    <figure
      aria-label={PERSON_DIALOG_COPY.previewLabel}
      className="m-0 mx-auto flex w-full max-w-[14rem] flex-col gap-3 md:max-w-none rounded-lg border border-solid border-[color:var(--color-line)] bg-[color:var(--color-white)] p-3"
    >
      <figcaption className="text-sm font-semibold text-[color:var(--color-primary)]">{PERSON_DIALOG_COPY.previewTitle}</figcaption>
      <PersonPhotoField person={person} />
      <div className="flex flex-col">
        <span className="text-base font-semibold text-[color:var(--color-ink)]">{name || PERSON_DIALOG_COPY.previewEmptyName}</span>
        <span className="text-sm text-[color:var(--color-muted)]">{title}</span>
      </div>
    </figure>
  );
};
