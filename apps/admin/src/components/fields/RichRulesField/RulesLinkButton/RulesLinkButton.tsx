import { Input } from "@kalortech/shared-components";
import { Button, Popover, Tooltip } from "antd";
import { Link } from "lucide-react";

import { RICH_RULES_COPY, RICH_RULES_ICON_SIZE } from "../RichRulesField.constants";
import { useRulesLinkButton } from "./RulesLinkButton.hooks";
import type { RulesLinkButtonProps } from "./RulesLinkButton.types";

// Adds or edits a link on the selected text, in a small popover. Only full https:// addresses are accepted.
export const RulesLinkButton = (props: RulesLinkButtonProps) => {
  const { isActive, isDisabled } = props;
  const { isOpen, address, error, onOpenChangeHandler, onAddressChangeHandler, onApplyHandler, onRemoveHandler } =
    useRulesLinkButton(props);

  return (
    <Popover
      open={isOpen && !isDisabled}
      trigger="click"
      placement="bottomLeft"
      onOpenChange={onOpenChangeHandler}
      content={
        <div className="flex w-64 flex-col gap-2">
          <Input
            aria-label={RICH_RULES_COPY.linkAddress}
            value={address}
            error={error}
            placeholder={RICH_RULES_COPY.linkPlaceholder}
            onChange={onAddressChangeHandler}
            onPressEnter={onApplyHandler}
          />
          <div className="flex justify-end gap-2">
            {isActive && (
              <Button size="small" onClick={onRemoveHandler}>
                {RICH_RULES_COPY.linkRemove}
              </Button>
            )}
            <Button size="small" type="primary" onClick={onApplyHandler}>
              {RICH_RULES_COPY.linkApply}
            </Button>
          </div>
        </div>
      }
    >
      <Tooltip title={isDisabled ? RICH_RULES_COPY.linkNeedsSelection : RICH_RULES_COPY.link}>
        <Button
          type={isActive ? "primary" : "text"}
          size="small"
          aria-label={RICH_RULES_COPY.link}
          aria-pressed={isActive}
          disabled={isDisabled}
          icon={<Link size={RICH_RULES_ICON_SIZE} aria-hidden="true" />}
        />
      </Tooltip>
    </Popover>
  );
};
