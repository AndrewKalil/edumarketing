import { CONTENT_GUIDES } from "./content.constants";
import { GETTING_STARTED_GUIDES } from "./gettingStarted.constants";
import { MANAGE_SCHOOL_GUIDES } from "./manageSchool.constants";
import { PLATFORM_GUIDES } from "./platform.constants";
import { PUBLISHING_GUIDES } from "./publishing.constants";
import type { HelpGuide } from "../HelpPage.types";

export const HELP_GUIDES: HelpGuide[] = [
  ...GETTING_STARTED_GUIDES,
  ...CONTENT_GUIDES,
  ...PUBLISHING_GUIDES,
  ...MANAGE_SCHOOL_GUIDES,
  ...PLATFORM_GUIDES,
];
