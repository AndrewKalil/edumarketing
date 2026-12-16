import { Capability } from "@edumarketing/domain";
import { CheckCheck, CloudUpload, CornerUpLeft, Send } from "lucide-react";

import { GuideAudienceKind, HelpTopic } from "../HelpPage.types";
import type { HelpGuide } from "../HelpPage.types";

const topic = HelpTopic.Publishing;
const publishers = { kind: GuideAudienceKind.Capability, capability: Capability.PublishDraft } as const;

export const PUBLISHING_GUIDES: HelpGuide[] = [
  {
    id: "submit-approval",
    topic,
    audience: { kind: GuideAudienceKind.WithoutCapability, capability: Capability.PublishDraft },
    title: "Send your changes for approval",
    summary: "Ask a school admin to publish your work.",
    keywords: ["submit", "publish", "review", "recall"],
    steps: [
      { text: "Press “Review changes” at the top." },
      { text: "Undo anything you do not want." },
      { text: "Press “Submit for approval”, add a note, then press Submit.", icon: Send },
    ],
    tips: ["Your editing pauses until the admin publishes or sends back. Press Recall to take it back."],
    related: ["undo-changes"],
  },
  {
    id: "publish",
    topic,
    audience: publishers,
    title: "Review and publish",
    summary: "Put your changes on the website.",
    keywords: ["publish", "live", "website", "check"],
    steps: [
      { text: "Press “Review changes” at the top." },
      { text: "Untick anything to hold back." },
      { text: "Press “Check before publishing”.", icon: CheckCheck },
      { text: "Press the Publish button.", icon: CloudUpload },
    ],
    tips: ["The website updates a few minutes later."],
    related: ["approve-drafts"],
  },
  {
    id: "approve-drafts",
    topic,
    audience: publishers,
    title: "Approve an editor’s changes",
    summary: "Publish, send back or discard what someone submitted.",
    keywords: ["approval", "review", "send back", "discard"],
    steps: [
      { text: "Press “Approvals” at the top." },
      { text: "Press “Review” beside a draft." },
      { text: "Publish, “Send back” with a note, or Discard.", icon: CornerUpLeft },
    ],
    related: ["publish"],
  },
  {
    id: "resolve-clash",
    topic,
    audience: { kind: GuideAudienceKind.Everyone },
    title: "Resolve a clash",
    summary: "What to do when two people changed the same thing.",
    keywords: ["conflict", "clash", "resolve"],
    steps: [
      { text: "Press “See what clashed” on the banner, or “Resolve” in Approvals." },
      { text: "Choose “Use published value” or “Keep draft value” for each." },
      { text: "Press “Resolve all”." },
    ],
    tips: ["A clash happens when someone else published the same field first."],
  },
];
