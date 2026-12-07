import { CardSection } from "~components";
import { SCHOOL_PLAN_LABELS } from "~services";

import { CONFIRM_COPY } from "./ConfirmStep.constants";
import type { ConfirmStepProps } from "./ConfirmStep.types";

// Step 4: everything in one list before anything is created.
export const ConfirmStep = (props: ConfirmStepProps) => {
  const { values } = props;
  const { name, slug, plan, hostname, brandPrimary, brandAccent, adminEmail, yearLabel, yearStartsOn, yearEndsOn } = values;

  return (
    <CardSection title={CONFIRM_COPY.title} description={CONFIRM_COPY.description}>
      <dl className="m-0 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm">
        <dt className="text-[color:var(--color-muted)]">{CONFIRM_COPY.school}</dt>
        <dd className="m-0 text-[color:var(--color-ink)]">{name}</dd>
        <dt className="text-[color:var(--color-muted)]">{CONFIRM_COPY.slug}</dt>
        <dd className="m-0 text-[color:var(--color-ink)]">{slug}</dd>
        <dt className="text-[color:var(--color-muted)]">{CONFIRM_COPY.plan}</dt>
        <dd className="m-0 text-[color:var(--color-ink)]">{SCHOOL_PLAN_LABELS[plan]}</dd>
        <dt className="text-[color:var(--color-muted)]">{CONFIRM_COPY.domain}</dt>
        <dd className="m-0 text-[color:var(--color-ink)]">{hostname.trim() || CONFIRM_COPY.noDomain}</dd>
        <dt className="text-[color:var(--color-muted)]">{CONFIRM_COPY.colours}</dt>
        <dd className="m-0 text-[color:var(--color-ink)]">
          {brandPrimary}, {brandAccent || CONFIRM_COPY.noAccent}
        </dd>
        <dt className="text-[color:var(--color-muted)]">{CONFIRM_COPY.admin}</dt>
        <dd className="m-0 text-[color:var(--color-ink)]">{adminEmail}</dd>
        <dt className="text-[color:var(--color-muted)]">{CONFIRM_COPY.year}</dt>
        <dd className="m-0 text-[color:var(--color-ink)]">
          {yearLabel} ({yearStartsOn} to {yearEndsOn})
        </dd>
      </dl>
    </CardSection>
  );
};
