import { isAnnouncementPostValid } from "@edumarketing/domain";
import cn from "classnames";

import { PostPreviewMarkdown } from "../PostPreviewMarkdown";
import { PostPreviewPhoto } from "../PostPreviewPhoto";
import { POST_PREVIEW_WELCOME_COPY } from "./PostPreviewWelcome.constants";
import type { PostPreviewWelcomeProps } from "./PostPreviewWelcome.types";

// The home welcome block: portrait photo with its description as caption on the left, text on the right.
export const PostPreviewWelcome = (props: PostPreviewWelcomeProps) => {
  const { announcement } = props;
  const { title, subtitle, bodyMd, imageMediaId } = announcement;
  const hasImage = imageMediaId !== null;

  if (!isAnnouncementPostValid({ title, bodyMd }, hasImage)) {
    return <p className="m-0 text-sm text-[color:var(--color-muted)]">{POST_PREVIEW_WELCOME_COPY.empty}</p>;
  }

  return (
    <div className={cn("grid items-start gap-4 rounded-lg bg-white p-4", hasImage && "grid-cols-[2fr_3fr]")}>
      {hasImage && <PostPreviewPhoto hasCaption mediaId={imageMediaId} className="aspect-[4/5]" />}
      <div className="flex min-w-0 flex-col gap-3">
        {title !== "" && <h4 className="m-0 text-xl font-semibold text-[color:var(--color-primary)]">{title}</h4>}
        {subtitle !== "" && <p className="m-0 text-base text-[color:var(--color-muted)]">{subtitle}</p>}
        {bodyMd !== "" && <PostPreviewMarkdown text={bodyMd} />}
      </div>
    </div>
  );
};
