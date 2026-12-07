import { FormControlLabel, Input } from "@kalortech/shared-components";
import { Alert, Button } from "antd";

import { AuthNotice, CardSection } from "~components";

import { EMAIL_CARD_COPY } from "./EmailCard.constants";
import { useEmailCard } from "./EmailCard.hooks";

export const EmailCard = () => {
  const { values, errors, onChange, handleSubmit, isSubmitting, isDisabled, currentEmail, pendingEmail, formError } =
    useEmailCard();
  const { email, currentPassword } = values;
  const { email: emailError, currentPassword: currentPasswordError } = errors;

  return (
    <CardSection title={EMAIL_CARD_COPY.title} description={EMAIL_CARD_COPY.description}>
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
        {pendingEmail && <Alert type="info" showIcon message={EMAIL_CARD_COPY.sent(pendingEmail)} />}
        {formError && <AuthNotice tone="danger">{formError}</AuthNotice>}
        <FormControlLabel label={EMAIL_CARD_COPY.current} name="currentEmail" layout="vertical">
          <Input id="currentEmail" name="currentEmail" value={currentEmail} isReadOnly />
        </FormControlLabel>
        <FormControlLabel label={EMAIL_CARD_COPY.newEmail} name="email" layout="vertical">
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            error={emailError}
            onChange={onChange}
          />
        </FormControlLabel>
        <FormControlLabel label={EMAIL_CARD_COPY.currentPassword} name="currentPassword" layout="vertical">
          <Input
            id="emailCurrentPassword"
            name="currentPassword"
            type="password"
            autoComplete="current-password"
            value={currentPassword}
            error={currentPasswordError}
            onChange={onChange}
          />
        </FormControlLabel>
        <div>
          <Button type="primary" htmlType="submit" loading={isSubmitting} disabled={isDisabled}>
            {EMAIL_CARD_COPY.submit}
          </Button>
        </div>
      </form>
    </CardSection>
  );
};
