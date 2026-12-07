import { CardSection } from "~components";

import { CONFIRM_COPY } from "./Confirm.constants";
import { toConfirmLines } from "./Confirm.utils";
import type { ConfirmProps } from "./Confirm.types";

// Step 4: the summary before anything is recorded.
export const Confirm = (props: ConfirmProps) => {
  const lines = toConfirmLines(props);

  return (
    <CardSection title={CONFIRM_COPY.title} description={CONFIRM_COPY.description}>
      <ul className="m-0 flex list-disc flex-col gap-2 pl-5 text-[color:var(--color-ink)]">
        {lines.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    </CardSection>
  );
};
