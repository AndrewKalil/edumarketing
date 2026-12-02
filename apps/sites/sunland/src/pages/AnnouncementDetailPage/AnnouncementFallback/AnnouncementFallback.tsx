import { ErrorBlock, Section } from "~components";

import { AnnouncementState } from "../AnnouncementDetailPage.constants";
import { AnnouncementGone } from "../AnnouncementGone";
import { AnnouncementSkeleton } from "../AnnouncementSkeleton";
import type { AnnouncementFallbackProps } from "./AnnouncementFallback.types";

// Everything the address can show instead of an announcement.
export const AnnouncementFallback = (props: AnnouncementFallbackProps) => {
  const { state, onRetry } = props;

  return (
    <>
      {state === AnnouncementState.Loading && <AnnouncementSkeleton />}
      {state === AnnouncementState.NotFound && <AnnouncementGone />}
      {state === AnnouncementState.Error && (
        <Section>
          <ErrorBlock onRetry={onRetry} />
        </Section>
      )}
    </>
  );
};
