// The elements the public site draws; everything else is reduced to its words.
export const POST_PREVIEW_MARKDOWN_ELEMENTS = ["p", "br", "strong", "em", "a", "ul", "ol", "li", "h2", "h3", "h4", "blockquote", "code"];

export const POST_PREVIEW_MARKDOWN_CLASS =
  "text-sm text-[color:var(--color-ink)] [&_a]:font-medium [&_a]:text-[color:var(--color-primary)] [&_a]:underline [&_a]:decoration-[color:var(--color-accent)] [&_a]:decoration-2 [&_a]:underline-offset-4 [&_ol]:m-0 [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:m-0 [&_p+p]:mt-3 [&_ul]:m-0 [&_ul]:list-disc [&_ul]:pl-5";
