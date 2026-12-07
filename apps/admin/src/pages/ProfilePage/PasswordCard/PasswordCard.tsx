import { FormControlLabel, Input } from "@kalortech/shared-components";
import { Button } from "antd";

import { AuthNotice, CardSection } from "~components";

import { PASSWORD_CARD_COPY } from "./PasswordCard.constants";
import { usePasswordCard } from "./PasswordCard.hooks";

export const PasswordCard = () => {
  const { values, errors, onChange, handleSubmit, isSubmitting, isDisabled, formError, strengthLabel } =
    usePasswordCard();
  const { currentPassword, password, confirmPassword } = values;
  const { currentPassword: currentPasswordError, password: passwordError, confirmPassword: confirmPasswordError } = errors;

  return (
    <CardSection title={PASSWORD_CARD_COPY.title} description={PASSWORD_CARD_COPY.description}>
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
        {formError && <AuthNotice tone="danger">{formError}</AuthNotice>}
        <FormControlLabel label={PASSWORD_CARD_COPY.currentPassword} name="currentPassword" layout="vertical">
          <Input
            id="currentPassword"
            name="currentPassword"
            type="password"
            autoComplete="current-password"
            value={currentPassword}
            error={currentPasswordError}
            onChange={onChange}
          />
        </FormControlLabel>
        <FormControlLabel label={PASSWORD_CARD_COPY.password} name="password" layout="vertical">
          <Input
            id="password"
            name="password"
            type="password"
            autoComplete="new-password"
            value={password}
            error={passwordError}
            onChange={onChange}
          />
          <p className="mt-1 text-sm text-[color:var(--color-muted)]" aria-live="polite">
            Strength: {strengthLabel}
          </p>
        </FormControlLabel>
        <FormControlLabel label={PASSWORD_CARD_COPY.confirmPassword} name="confirmPassword" layout="vertical">
          <Input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            autoComplete="new-password"
            value={confirmPassword}
            error={confirmPasswordError}
            onChange={onChange}
          />
        </FormControlLabel>
        <div>
          <Button type="primary" htmlType="submit" loading={isSubmitting} disabled={isDisabled}>
            {PASSWORD_CARD_COPY.submit}
          </Button>
        </div>
      </form>
    </CardSection>
  );
};
