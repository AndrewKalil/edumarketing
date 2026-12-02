import { getLinkRel } from "../Markdown.utils";
import type { MarkdownLinkProps } from "./MarkdownLink.types";

export const MarkdownLink = (props: MarkdownLinkProps) => {
  const { href, children } = props;

  return (
    <a href={href} rel={getLinkRel(href)}>
      {children}
    </a>
  );
};
