import { FormControlLabel, Input } from "@kalortech/shared-components";
import { Modal } from "antd";

import { RoleRadioCards } from "../RoleRadioCards";
import { SectionsGrid } from "../SectionsGrid";
import { INVITE_DIALOG_COPY } from "./InviteDialog.constants";
import { useInviteDialog } from "./InviteDialog.hooks";
import type { InviteDialogProps } from "./InviteDialog.types";

// Invite by email: name is optional, the role decides what the sections grid shows.
export const InviteDialog = (props: InviteDialogProps) => {
  const { isOpen } = props;
  const { values, errors, isSubmitting, isSectionEditor, onChange, onSubmitHandler, onCancelHandler } =
    useInviteDialog(props);
  const { email, fullName, role, sections } = values;
  const { email: emailError, sections: sectionsError } = errors;

  return (
    <Modal
      open={isOpen}
      title={INVITE_DIALOG_COPY.title}
      okText={INVITE_DIALOG_COPY.submit}
      cancelText={INVITE_DIALOG_COPY.cancel}
      confirmLoading={isSubmitting}
      onOk={onSubmitHandler}
      onCancel={onCancelHandler}
      destroyOnHidden
    >
      <div className="flex flex-col gap-5">
        <FormControlLabel label={INVITE_DIALOG_COPY.email} name="email" required layout="vertical">
          <Input
            id="email"
            name="email"
            type="email"
            value={email}
            error={emailError}
            placeholder={INVITE_DIALOG_COPY.emailPlaceholder}
            onChange={onChange}
          />
        </FormControlLabel>
        <FormControlLabel label={INVITE_DIALOG_COPY.fullName} name="fullName" layout="vertical">
          <Input id="fullName" name="fullName" value={fullName} onChange={onChange} />
        </FormControlLabel>
        <FormControlLabel label={INVITE_DIALOG_COPY.role} name="role" layout="vertical">
          <RoleRadioCards name="role" value={role} onChange={onChange} />
        </FormControlLabel>
        {isSectionEditor && (
          <FormControlLabel label={INVITE_DIALOG_COPY.sections} name="sections" layout="vertical">
            <SectionsGrid name="sections" value={sections} error={typeof sectionsError === "string" ? sectionsError : undefined} onChange={onChange} />
          </FormControlLabel>
        )}
      </div>
    </Modal>
  );
};
