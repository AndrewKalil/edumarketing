import { Button, Modal } from "antd";

import { CardSection } from "~components";

import { DANGER_ZONE_COPY } from "./DangerZoneCard.constants";
import { useDangerZoneCard } from "./DangerZoneCard.hooks";
import type { DangerZoneCardProps } from "./DangerZoneCard.types";

export const DangerZoneCard = (props: DangerZoneCardProps) => {
  const { schoolName, isActive, isBusy } = props;
  const { isOpen, onPrimaryClickHandler, onConfirmHandler, onCloseHandler } = useDangerZoneCard(props);

  return (
    <CardSection title={DANGER_ZONE_COPY.title}>
      <p className="m-0 text-sm text-[color:var(--color-muted)]">
        {isActive ? DANGER_ZONE_COPY.turnOffHelp : DANGER_ZONE_COPY.turnOnHelp}
      </p>
      <div>
        <Button danger={isActive} type={isActive ? "default" : "primary"} loading={isBusy} onClick={onPrimaryClickHandler}>
          {isActive ? DANGER_ZONE_COPY.turnOffLabel : DANGER_ZONE_COPY.turnOnLabel}
        </Button>
      </div>
      <Modal
        open={isOpen}
        title={DANGER_ZONE_COPY.confirmTitle(schoolName)}
        okText={DANGER_ZONE_COPY.confirm}
        cancelText={DANGER_ZONE_COPY.cancel}
        okButtonProps={{ danger: true }}
        destroyOnHidden
        onOk={onConfirmHandler}
        onCancel={onCloseHandler}
      >
        {DANGER_ZONE_COPY.confirmBody}
      </Modal>
    </CardSection>
  );
};
