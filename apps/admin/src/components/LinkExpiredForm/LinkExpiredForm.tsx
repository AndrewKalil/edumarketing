import { FormControlLabel, Input } from "@kalortech/shared-components";
import { Button } from "antd";

import { AuthNotice } from "~components/AuthNotice";
import { AUTH_COPY } from "~services";

import { LINK_EXPIRED_FORM_LABELS } from "./LinkExpiredForm.constants";
import { useLinkExpiredForm } from "./LinkExpiredForm.hooks";
import type { LinkExpiredFormProps } from "./LinkExpiredForm.types";

export const LinkExpiredForm = (props: LinkExpiredFormProps) => {
  const { values, errors, formError, isSubmitting, onChange, handleSubmit } =
    useLinkExpiredForm(props);
  const { email } = values;
  const { email: emailError } = errors;

  return (
    <form onSubmit={handleSubmit} noValidate>
      <AuthNotice tone="warning">{AUTH_COPY.linkExpired}</AuthNotice>
      {formError && <AuthNotice tone="danger">{formError}</AuthNotice>}
      <FormControlLabel
        label={LINK_EXPIRED_FORM_LABELS.email}
        name="email"
        layout="vertical"
        isGutterBottom
      >
        <Input
          id="email"
          name="email"
          type="email"
          autoComplete="username"
          value={email}
          error={emailError}
          onChange={onChange}
        />
      </FormControlLabel>
      <Button type="primary" htmlType="submit" block loading={isSubmitting}>
        {LINK_EXPIRED_FORM_LABELS.submit}
      </Button>
    </form>
  );
};
