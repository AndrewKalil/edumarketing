import { MarkdownLink } from "./MarkdownLink";

export const MARKDOWN_COMPONENTS = { a: MarkdownLink };

// Everything else in published text is reduced to its words.
export const ALLOWED_ELEMENTS = ["p", "br", "strong", "em", "a", "ul", "ol", "li", "h2", "h3", "h4", "blockquote", "code"];
export const EXTERNAL_LINK_PATTERN = /^https?:\/\//i;
export const EXTERNAL_LINK_REL = "noopener noreferrer";
