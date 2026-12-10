import { Drawer, Popover } from "antd";

import { useIconField } from "./IconField.hooks";
import styles from "./IconField.module.scss";
import { IconPanel } from "./IconPanel";
import { IconTrigger } from "./IconTrigger";
import type { IconFieldProps } from "./IconField.types";

// A button showing the chosen icon. Opens a popover (a bottom sheet on phones) with a searchable grid of
// the curated category icons.
export const IconField = (props: IconFieldProps) => {
  const { id, value, isReadOnly } = props;
  const {
    triggerRef,
    isOpen,
    isMobile,
    iconName,
    iconLabel,
    onOpenHandler,
    onOpenChangeHandler,
    onCloseHandler,
    onPickHandler,
  } = useIconField(props);

  if (isMobile) {
    return (
      <>
        <IconTrigger
          ref={triggerRef}
          id={id}
          iconName={iconName}
          iconLabel={iconLabel}
          isOpen={isOpen}
          isReadOnly={isReadOnly}
          onClick={onOpenHandler}
        />
        <Drawer open={isOpen} placement="bottom" size="auto" closable={false} title={null} destroyOnHidden onClose={onCloseHandler}>
          <IconPanel value={value} onPick={onPickHandler} onClose={onCloseHandler} />
        </Drawer>
      </>
    );
  }

  return (
    <Popover
      open={isOpen}
      trigger="click"
      placement="bottomLeft"
      arrow={false}
      destroyOnHidden
      content={
        <div className={styles.popover}>
          <IconPanel value={value} onPick={onPickHandler} onClose={onCloseHandler} />
        </div>
      }
      onOpenChange={onOpenChangeHandler}
    >
      <IconTrigger
        ref={triggerRef}
        id={id}
        iconName={iconName}
        iconLabel={iconLabel}
        isOpen={isOpen}
        isReadOnly={isReadOnly}
      />
    </Popover>
  );
};
