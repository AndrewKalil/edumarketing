import { Button, Tooltip } from "antd";
import { Lock } from "lucide-react";

import { TakeOverModal } from "~components/TakeOverModal";

const ICON_SIZE = 15;

export const LockIndicatorOther = (props: {
  holderName: string | null;
  tooltip: string;
  canTakeOver: boolean;
  isPending: boolean;
  isTakeOverOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  onConfirm: () => Promise<void>;
}) => {
  const { holderName, tooltip, canTakeOver, isPending, isTakeOverOpen, onOpen, onClose, onConfirm } = props;

  return (
    <>
      <Tooltip title={tooltip} placement="bottomRight">
        <Button
          type="text"
          icon={<Lock size={ICON_SIZE} className="text-[color:var(--color-accent)]" />}
          onClick={canTakeOver ? onOpen : undefined}
          style={canTakeOver ? undefined : { cursor: "default" }}
        />
      </Tooltip>
      <TakeOverModal
        isOpen={isTakeOverOpen}
        holderName={holderName}
        isPending={isPending}
        onConfirm={onConfirm}
        onCancel={onClose}
      />
    </>
  );
};
