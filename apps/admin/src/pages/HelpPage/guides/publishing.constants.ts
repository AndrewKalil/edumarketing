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
      { text: "Press “Submit for approval”, add a note, then press Submit.", icon: Send, image: { src: "/help/submit-approval-3.webp", alt: "The Submit for approval window with a note field" } },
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
      { text: "Untick anything to hold back.", image: { src: "/help/publish-2.webp", alt: "Review changes with a tick box beside each change" } },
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
      { text: "Press “Review” beside a draft.", image: { src: "/help/approve-drafts-2.webp", alt: "The Waiting for approval window with a Review link" } },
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
      { text: "Press “See what clashed” on the banner. A school admin can also press “Resolve” in Approvals." },
      { text: "A school admin chooses “Use published value” or “Keep draft value” for each.", image: { src: "/help/resolve-clash-2.webp", alt: "A clash with the Use published value and Keep draft value choices" } },
      { text: "The admin then presses “Resolve all”." },
    ],
    tips: [
      "A clash happens when someone else published the same field first.",
      "If you cannot publish, ask a school admin, or press “Start from scratch” and enter your changes again.",
    ],
  },
];
