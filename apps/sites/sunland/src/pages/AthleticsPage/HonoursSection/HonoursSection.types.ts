import type { HonourYearGroup } from "@edumarketing/domain";

import type { PublicHonour } from "~services";

export interface HonoursSectionProps {
  years: HonourYearGroup<PublicHonour>[];
}
