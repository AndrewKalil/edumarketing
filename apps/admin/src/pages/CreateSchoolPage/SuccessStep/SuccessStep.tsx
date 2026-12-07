import { generatePath } from "@kalortech/shared-logic";
import { Alert, Button } from "antd";
import { Link } from "react-router-dom";

import { CardSection } from "~components";
import { AppRoute, SCHOOL_SLUG_PARAM } from "~constants";

import { SUCCESS_COPY } from "./SuccessStep.constants";
import type { SuccessStepProps } from "./SuccessStep.types";

// After the school exists. A failed invitation does not undo the school; it says how to resend.
export const SuccessStep = (props: SuccessStepProps) => {
  const { result } = props;
  const { schoolSlug, schoolName, hostname, isInviteSent } = result;

  return (
    <div className="flex max-w-3xl flex-col gap-4">
      <CardSection title={SUCCESS_COPY.title(schoolName)} description={SUCCESS_COPY.description}>
        <Alert
          type={isInviteSent ? "success" : "warning"}
          showIcon
          title={isInviteSent ? SUCCESS_COPY.inviteSent : SUCCESS_COPY.inviteFailed}
        />
        <dl className="m-0 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm">
          <dt className="text-[color:var(--color-muted)]">{SUCCESS_COPY.url}</dt>
          <dd className="m-0 text-[color:var(--color-ink)]">
            {hostname ? `${SUCCESS_COPY.httpsPrefix}${hostname}` : SUCCESS_COPY.noDomain}
          </dd>
        </dl>
        <p className="m-0 text-sm text-[color:var(--color-muted)]">{SUCCESS_COPY.rebuild}</p>
        <div className="flex flex-wrap gap-3">
          <Link to={generatePath(AppRoute.PlatformSchoolDetail, { [SCHOOL_SLUG_PARAM]: schoolSlug })}>
            <Button type="primary">{SUCCESS_COPY.viewSchool}</Button>
          </Link>
          <Link to={generatePath(AppRoute.School, { [SCHOOL_SLUG_PARAM]: schoolSlug })}>
            <Button>{SUCCESS_COPY.openAdmin}</Button>
          </Link>
          <Link to={AppRoute.PlatformSchools}>
            <Button>{SUCCESS_COPY.allSchools}</Button>
          </Link>
        </div>
      </CardSection>
    </div>
  );
};
