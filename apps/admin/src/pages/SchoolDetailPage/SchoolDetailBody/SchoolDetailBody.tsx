import { Tag } from "antd";
import { Link } from "react-router-dom";

import { AppRoute } from "~constants";

import { DangerZoneCard } from "../DangerZoneCard";
import { DomainCard } from "../DomainCard";
import { PlanCard } from "../PlanCard";
import { SCHOOL_DETAIL_COPY } from "../SchoolDetailPage.constants";
import { SchoolLinksCard } from "../SchoolLinksCard";
import type { SchoolDetailBodyProps } from "./SchoolDetailBody.types";

export const SchoolDetailBody = (props: SchoolDetailBodyProps) => {
  const { school, isPlanPending, isActivePending, onChangePlan, onSaveHostname, onChangeActive } = props;
  const { slug, name, plan, isActive, primaryHostname } = school;

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-4">
      <div className="flex items-center gap-3">
        <Link to={AppRoute.PlatformSchools}>{SCHOOL_DETAIL_COPY.back}</Link>
        <Tag color={isActive ? "success" : "default"}>
          {isActive ? SCHOOL_DETAIL_COPY.statusLive : SCHOOL_DETAIL_COPY.statusOff}
        </Tag>
      </div>
      <PlanCard plan={plan} isSaving={isPlanPending} onChangePlan={onChangePlan} />
      <DomainCard hostname={primaryHostname} onSave={onSaveHostname} />
      <SchoolLinksCard schoolSlug={slug} />
      <DangerZoneCard schoolName={name} isActive={isActive} isBusy={isActivePending} onChangeActive={onChangeActive} />
    </div>
  );
};
