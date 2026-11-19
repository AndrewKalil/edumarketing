import { Button } from "antd";
import { Check } from "lucide-react";

import { LOCK_INDICATOR_COPY } from "./LockIndicator.constants";

const ICON_SIZE = 15;

export const LockIndicatorMine = (props: {
  minutesLeft: number | null;
  isCountdown: boolean;
  isPending: boolean;
  onDone: () => Promise<void>;
}) => {
  const { minutesLeft, isCountdown, isPending, onDone } = props;
  const label =
    isCountdown && minutesLeft !== null
      ? LOCK_INDICATOR_COPY.endsIn(minutesLeft)
      : LOCK_INDICATOR_COPY.doneEditing;

  return (
    <Button
      type="text"
      icon={<Check size={ICON_SIZE} className="text-[color:var(--color-primary)]" />}
      loading={isPending}
      onClick={onDone}
    >
      <span className={isCountdown ? "text-[color:var(--color-accent)]" : undefined}>{label}</span>
    </Button>
  );
};
