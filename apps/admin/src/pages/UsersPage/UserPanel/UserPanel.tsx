import { Button, Drawer, Popconfirm, Tooltip } from "antd";

import { RoleRadioCards } from "../RoleRadioCards";
import { SectionsGrid } from "../SectionsGrid";
import { USERS_PAGE_COPY } from "../UsersPage.constants";
import { getUserDisplayName } from "../UsersPage.utils";
import { USER_PANEL_COPY, USER_PANEL_SIZE } from "./UserPanel.constants";
import { useUserPanel } from "./UserPanel.hooks";
import type { UserPanelProps } from "./UserPanel.types";

// Edit one person's access. Changes apply as you make them; account actions sit at the bottom.
export const UserPanel = (props: UserPanelProps) => {
  const { user, actions, isBusy, onClose } = props;
  const {
    role,
    sections,
    isSectionEditor,
    isMissingSections,
    onRoleChangeHandler,
    onSectionsChangeHandler,
    onTurnOffHandler,
    onTurnOnHandler,
    onResendHandler,
  } = useUserPanel(props);

  return (
    <Drawer open={user !== null} onClose={onClose} size={USER_PANEL_SIZE} title={user ? getUserDisplayName(user) : ""} destroyOnHidden>
      {user && actions && (
        <div className="flex flex-col gap-6">
          <p className="m-0 text-sm text-[color:var(--color-muted)]">{user.email}</p>
          {user.status === "turned_off" && (
            <p className="m-0 text-sm text-[color:var(--color-muted)]">{USER_PANEL_COPY.turnedOffNote}</p>
          )}
          {user.status === "invited" && (
            <p className="m-0 text-sm text-[color:var(--color-muted)]">{USERS_PAGE_COPY.pendingHint}</p>
          )}
          {user.status === "invite_expired" && (
            <p className="m-0 text-sm text-[color:var(--color-muted)]">{USERS_PAGE_COPY.expiredHint}</p>
          )}
          {actions.canEditAccess && (
            <>
              <section className="flex flex-col gap-2">
                <h3 className="m-0 text-sm font-semibold text-[color:var(--color-primary)]">{USER_PANEL_COPY.role}</h3>
                <RoleRadioCards
                  name="role"
                  value={role}
                  isDisabled={actions.roleLockedReason !== null}
                  disabledReason={actions.roleLockedReason}
                  onChange={onRoleChangeHandler}
                />
              </section>
              {isSectionEditor && (
                <section className="flex flex-col gap-2">
                  <h3 className="m-0 text-sm font-semibold text-[color:var(--color-primary)]">{USER_PANEL_COPY.sections}</h3>
                  <SectionsGrid
                    name="sections"
                    value={sections}
                    error={isMissingSections ? USERS_PAGE_COPY.sectionsRequired : undefined}
                    onChange={onSectionsChangeHandler}
                  />
                </section>
              )}
            </>
          )}
          <div className="flex flex-wrap gap-2 border-t border-[color:var(--color-line)] pt-4">
            {actions.canResend && <Button onClick={onResendHandler}>{USER_PANEL_COPY.resend}</Button>}
            {actions.canTurnOn && (
              <Button loading={isBusy} onClick={onTurnOnHandler}>
                {USER_PANEL_COPY.turnOn}
              </Button>
            )}
            {actions.canTurnOff && (
              <Tooltip title={actions.turnOffDisabledReason}>
                <span>
                  <Popconfirm
                    title={USER_PANEL_COPY.turnOffConfirmTitle}
                    description={USER_PANEL_COPY.turnOffConfirmBody}
                    okText={USER_PANEL_COPY.turnOffConfirm}
                    cancelText={USER_PANEL_COPY.cancel}
                    onConfirm={onTurnOffHandler}
                    disabled={actions.turnOffDisabledReason !== null}
                  >
                    <Button danger loading={isBusy} disabled={actions.turnOffDisabledReason !== null}>
                      {USER_PANEL_COPY.turnOff}
                    </Button>
                  </Popconfirm>
                </span>
              </Tooltip>
            )}
          </div>
        </div>
      )}
    </Drawer>
  );
};
