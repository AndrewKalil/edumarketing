import { Segmented } from "antd";

import { POST_PREVIEW_COPY } from "./PostPreview.constants";
import { usePostPreview } from "./PostPreview.hooks";
import { PostPreviewView } from "./PostPreview.types";
import { PostPreviewFeed } from "./PostPreviewFeed";
import { PostPreviewHero } from "./PostPreviewHero";
import { PostPreviewWelcome } from "./PostPreviewWelcome";
import type { PostPreviewProps } from "./PostPreview.types";

// Presentational: mirrors how the public site renders the post, in admin tokens. No site code is imported.
export const PostPreview = (props: PostPreviewProps) => {
  const { announcement } = props;
  const { view, viewOptions, onViewChangeHandler } = usePostPreview({ isWelcome: announcement.isWelcome });

  return (
    <section aria-label={POST_PREVIEW_COPY.title} className="flex flex-col gap-3 md:sticky md:top-0">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="m-0 text-sm font-semibold text-[color:var(--color-ink)]">{POST_PREVIEW_COPY.title}</h3>
        <Segmented
          aria-label={POST_PREVIEW_COPY.toggleLabel}
          options={viewOptions}
          value={view}
          onChange={onViewChangeHandler}
        />
      </div>
      <div className="rounded-lg bg-[color:var(--color-tint-2)] p-4">
        {view === PostPreviewView.Feed && <PostPreviewFeed announcement={announcement} />}
        {view === PostPreviewView.Hero && <PostPreviewHero announcement={announcement} />}
        {view === PostPreviewView.Welcome && <PostPreviewWelcome announcement={announcement} />}
      </div>
    </section>
  );
};
