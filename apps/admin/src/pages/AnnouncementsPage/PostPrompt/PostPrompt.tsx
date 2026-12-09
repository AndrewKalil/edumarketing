import { Button, Tooltip } from "antd";
import { Image } from "lucide-react";

import { ComposerAuthorCrest } from "~components";
import { useCurrentSchool } from "~hooks";

import { POST_PROMPT_COPY, POST_PROMPT_ICON_SIZE } from "./PostPrompt.constants";
import type { PostPromptProps } from "./PostPrompt.types";

// "What is the news?" bar: opens the composer, like the start of a post on a social page.
export const PostPrompt = (props: PostPromptProps) => {
  const { onOpen } = props;
  const { school } = useCurrentSchool();
  const prompt = POST_PROMPT_COPY.prompt(school?.name ?? "");

  return (
    <div className="flex items-center gap-3">
      <ComposerAuthorCrest />
      <button
        type="button"
        className="h-10 min-w-0 flex-1 cursor-pointer truncate rounded-full border-0 bg-[color:var(--color-tint-2)] px-4 text-left text-sm text-[color:var(--color-muted)] hover:bg-[color:var(--color-tint-1)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[color:var(--color-primary)]"
        onClick={onOpen}
      >
        {prompt}
      </button>
      <Tooltip title={POST_PROMPT_COPY.photo}>
        <Button
          type="text"
          aria-label={POST_PROMPT_COPY.photo}
          icon={<Image size={POST_PROMPT_ICON_SIZE} aria-hidden="true" />}
          onClick={onOpen}
        />
      </Tooltip>
    </div>
  );
};
