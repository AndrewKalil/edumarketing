import { canEditSection, canPerform } from "@edumarketing/domain";
import type { Membership } from "@edumarketing/domain";

import { GuideAudienceKind, HelpTopic } from "./HelpPage.types";
import type { HelpGuide, HelpGuideGroup } from "./HelpPage.types";

export const isGuideVisible = (membership: Membership, guide: HelpGuide): boolean => {
  const { audience } = guide;
  switch (audience.kind) {
    case GuideAudienceKind.Everyone:
      return true;
    case GuideAudienceKind.Section:
      return canEditSection(membership, audience.section);
    case GuideAudienceKind.Capability:
      return canPerform(membership, { capability: audience.capability });
    case GuideAudienceKind.WithoutCapability:
      return !canPerform(membership, { capability: audience.capability });
    default: {
      const unreachable: never = audience;
      throw new Error(`Unhandled audience: ${String(unreachable)}`);
    }
  }
};

export const filterGuides = (guides: HelpGuide[], query: string): HelpGuide[] => {
  const needle = query.trim().toLowerCase();
  if (!needle) return guides;
  return guides.filter((guide) =>
    [guide.title, guide.summary, ...guide.keywords].some((text) => text.toLowerCase().includes(needle)),
  );
};

export const groupGuidesByTopic = (guides: HelpGuide[]): HelpGuideGroup[] =>
  Object.values(HelpTopic)
    .map((topic) => ({ topic, guides: guides.filter((guide) => guide.topic === topic) }))
    .filter((group) => group.guides.length > 0);
