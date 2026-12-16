import type { Capability, ScreenSection } from "@edumarketing/domain";
import type { LucideIcon } from "lucide-react";

export enum HelpTopic {
  GettingStarted = "getting-started",
  Content = "content",
  Publishing = "publishing",
  ManageSchool = "manage-school",
  Platform = "platform",
}

export enum GuideAudienceKind {
  Everyone = "everyone",
  Section = "section",
  Capability = "capability",
  WithoutCapability = "without-capability",
}

export type GuideAudience =
  | { kind: GuideAudienceKind.Everyone }
  | { kind: GuideAudienceKind.Section; section: ScreenSection }
  | { kind: GuideAudienceKind.Capability; capability: Capability }
  | { kind: GuideAudienceKind.WithoutCapability; capability: Capability };

export interface HelpStepImage {
  src: string;
  alt: string;
}

export interface HelpStep {
  text: string;
  icon?: LucideIcon;
  image?: HelpStepImage;
}

export interface HelpGuide {
  id: string;
  topic: HelpTopic;
  title: string;
  summary: string;
  keywords: string[];
  audience: GuideAudience;
  steps: HelpStep[];
  tips?: string[];
  related?: string[];
}

export interface HelpGuideGroup {
  topic: HelpTopic;
  guides: HelpGuide[];
}
