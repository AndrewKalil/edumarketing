import { SITE_URL } from "~constants";

import { EXTERNAL_LINK_PATTERN, EXTERNAL_LINK_REL } from "./Markdown.constants";

export const getLinkRel = (href: string | undefined): string | undefined =>
  href && EXTERNAL_LINK_PATTERN.test(href) && !href.startsWith(SITE_URL) ? EXTERNAL_LINK_REL : undefined;
