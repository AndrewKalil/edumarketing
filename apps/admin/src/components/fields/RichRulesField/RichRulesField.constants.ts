export const RICH_RULES_COPY = {
  bold: "Bold",
  italic: "Italic",
  link: "Link",
  linkNeedsSelection: "Select text to add a link",
  bulletList: "Bulleted list",
  orderedList: "Numbered list",
  toolbarLabel: "Text formatting",
  linkAddress: "Link address",
  linkPlaceholder: "https://",
  linkApply: "Apply",
  linkRemove: "Remove link",
  linkInvalid: "Enter a full address that starts with https://",
  previewToggle: "How it looks on the website",
  previewEmpty: "Nothing to show yet.",
};

export const RICH_RULES_LINK_PATTERN = /^https:\/\/\S+$/i;
export const RICH_RULES_LINK_PROTOCOL = "https";
export const RICH_RULES_ICON_SIZE = 16;

// Elements the website renders from Markdown. The preview shows exactly these.
export const RICH_RULES_ALLOWED_ELEMENTS = ["p", "strong", "em", "ul", "ol", "li", "a"];

// Markdown the simple editor cannot represent. A group using any of it keeps the full Markdown editor, so nothing is
// dropped or rewritten behind the editor's back.
export const RICH_RULES_UNSUPPORTED_PATTERNS: RegExp[] = [
  /^\s{0,3}#{1,6}\s/m,
  /^\s*\|.*\|/m,
  /^\s{0,3}(```|~~~)/m,
  /!\[/,
  /<\/?[a-zA-Z][^>]*>/,
  /^\s*[-*+]\s+\[[ xX]\]/m,
  /^\s{0,3}>/m,
  /^\s{0,3}([-*_])(\s*\1){2,}\s*$/m,
  /~~/,
  /`/,
];
