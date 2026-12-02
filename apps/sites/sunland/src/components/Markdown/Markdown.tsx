import cn from "classnames";
import ReactMarkdown from "react-markdown";

import { ALLOWED_ELEMENTS, MARKDOWN_COMPONENTS } from "./Markdown.constants";
import styles from "./Markdown.module.scss";
import type { MarkdownProps } from "./Markdown.types";

export const Markdown = (props: MarkdownProps) => {
  const { text, className } = props;

  return (
    <div className={cn(styles.body, className)}>
      <ReactMarkdown allowedElements={ALLOWED_ELEMENTS} components={MARKDOWN_COMPONENTS} skipHtml unwrapDisallowed>
        {text}
      </ReactMarkdown>
    </div>
  );
};
