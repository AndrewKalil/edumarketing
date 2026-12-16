import { HelpTopic } from "./HelpPage.types";

export const HELP_PAGE_COPY = {
  title: "Help",
  searchPlaceholder: "Search help",
  noMatches: (query: string) => `No guides match “${query}”.`,
} as const;

export const HELP_TOPIC_LABELS: Record<HelpTopic, string> = {
  [HelpTopic.GettingStarted]: "Getting started",
  [HelpTopic.Content]: "Content",
  [HelpTopic.Publishing]: "Publishing",
  [HelpTopic.ManageSchool]: "Manage school",
  [HelpTopic.Platform]: "Platform",
};
