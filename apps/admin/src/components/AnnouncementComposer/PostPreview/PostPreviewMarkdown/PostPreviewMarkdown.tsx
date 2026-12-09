import cn from "classnames";
import ReactMarkdown from "react-markdown";

import { POST_PREVIEW_MARKDOWN_CLASS, POST_PREVIEW_MARKDOWN_ELEMENTS } from "./PostPreviewMarkdown.constants";
import type { PostPreviewMarkdownProps } from "./PostPreviewMarkdown.types";

// Announcement text as the website draws it: links in the brand colour with the accent underline.
export const PostPreviewMarkdown = (props: PostPreviewMarkdownProps) => {
  const { text, className } = props;

  return (
    <div className={cn(POST_PREVIEW_MARKDOWN_CLASS, className)}>
      <ReactMarkdown skipHtml unwrapDisallowed allowedElements={POST_PREVIEW_MARKDOWN_ELEMENTS}>
        {text}
      </ReactMarkdown>
    </div>
  );
};
