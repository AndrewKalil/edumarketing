import { isAnnouncementPostValid } from "@edumarketing/domain";
import cn from "classnames";

import { PostPreviewMarkdown } from "../PostPreviewMarkdown";
import { PostPreviewPhoto } from "../PostPreviewPhoto";
import { POST_PREVIEW_HERO_COPY } from "./PostPreviewHero.constants";
import type { PostPreviewHeroProps } from "./PostPreviewHero.types";

// The home hero slide: the photo behind the text, or a plain brand panel when there is no photo.
export const PostPreviewHero = (props: PostPreviewHeroProps) => {
  const { announcement } = props;
  const { title, bodyMd, imageMediaId } = announcement;
  const hasImage = imageMediaId !== null;
  const hasText = title !== "" || bodyMd !== "";

  if (!isAnnouncementPostValid({ title, bodyMd }, hasImage)) {
    return <p className="m-0 text-sm text-[color:var(--color-muted)]">{POST_PREVIEW_HERO_COPY.empty}</p>;
  }

  return (
    <div
      className={cn(
        "relative flex aspect-video items-end overflow-hidden rounded-lg",
        !hasImage && "bg-[color:var(--color-primary-deep)]",
      )}
    >
      {hasImage && <PostPreviewPhoto mediaId={imageMediaId} className="absolute inset-0 h-full" />}
      {hasImage && hasText && <div className="absolute inset-0 bg-black/40" />}
      <div className="relative flex flex-col items-start gap-3 p-5 text-white">
        {title !== "" && <h4 className="m-0 text-xl font-semibold">{title}</h4>}
        {bodyMd !== "" && <PostPreviewMarkdown text={bodyMd} className="line-clamp-3 !text-white [&_a]:!text-white" />}
        {hasText && (
          <span className="rounded-lg bg-[color:var(--color-accent)] px-4 py-2 text-sm font-semibold text-[color:var(--color-ink)]">
            {POST_PREVIEW_HERO_COPY.button}
          </span>
        )}
      </div>
    </div>
  );
};
