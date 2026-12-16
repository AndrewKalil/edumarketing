import { Capability } from "@edumarketing/domain";

import { GuideAudienceKind, HelpTopic } from "../HelpPage.types";
import type { HelpGuide } from "../HelpPage.types";

export const PLATFORM_GUIDES: HelpGuide[] = [
  {
    id: "create-school",
    topic: HelpTopic.Platform,
    audience: { kind: GuideAudienceKind.Capability, capability: Capability.ManagePlatform },
    title: "Create a school",
    summary: "Add a new school to the platform.",
    keywords: ["tenant", "school", "platform"],
    steps: [
      { text: "Open Schools and press “Create school”." },
      { text: "Fill School details, Brand, First admin and the school year.", image: { src: "/help/create-school-2.webp", alt: "The School details step of Create school" } },
      { text: "Check and press “Create school”." },
    ],
  },
];
