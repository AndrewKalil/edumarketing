import { useCallback } from "react";
import { Button, Tag } from "antd";

import { ACCESS_COPY } from "~services";

import styles from "./SchoolPickerItem.module.scss";
import type { SchoolPickerItemProps } from "./SchoolPickerItem.types";

export const SchoolPickerItem = (props: SchoolPickerItemProps) => {
  const { schoolSlug, name, isInactive, isRemembered, onSelect } = props;

  const onClickHandler = useCallback(() => {
    onSelect(schoolSlug);
  }, [onSelect, schoolSlug]);

  return (
    <Button
      block
      size="large"
      type={isRemembered ? "primary" : "default"}
      onClick={onClickHandler}
    >
      <span className={styles.content}>
        <span className={styles.name}>{name}</span>
        <span className={styles.tags}>
          {isInactive && <Tag>{ACCESS_COPY.inactive}</Tag>}
          {isRemembered && <Tag>{ACCESS_COPY.lastUsed}</Tag>}
        </span>
      </span>
    </Button>
  );
};
