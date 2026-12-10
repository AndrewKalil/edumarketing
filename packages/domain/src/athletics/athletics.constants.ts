// Text in [square brackets] is a placeholder the school must confirm.
// [text] that is not the start of a Markdown link: [label](url) is a link, not a placeholder.
export const PLACEHOLDER_PATTERN = /\[[^\]]*\](?!\()/;

export const NUMERIC_YEAR_PATTERN = /^\d+$/;

export const TEAM_ANCHOR_PREFIX = "team-";
export const ATHLETICS_PATH = "/athletics";

// Mirrors the featured_max trigger in backend ticket 67-honours-photo-featured.
export const HONOURS_FEATURED_MAX = 3;
