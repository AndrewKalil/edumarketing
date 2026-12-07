import { SchoolDetailBody } from "./SchoolDetailBody";
import { useSchoolDetailPage } from "./SchoolDetailPage.hooks";
import { SchoolDetailState } from "./SchoolDetailState";
import { SchoolNotFound } from "./SchoolNotFound";

// One school as the platform admin sees it. No content here: the school's own admins edit that.
export const SchoolDetailPage = () => {
  const { school, isLoading, isError, isPlanPending, isActivePending, changePlan, changeHostnameAsync, changeActive } =
    useSchoolDetailPage();

  if (isLoading || isError) return <SchoolDetailState isError={isError} />;

  return school ? (
    <SchoolDetailBody
      school={school}
      isPlanPending={isPlanPending}
      isActivePending={isActivePending}
      onChangePlan={changePlan}
      onSaveHostname={changeHostnameAsync}
      onChangeActive={changeActive}
    />
  ) : (
    <SchoolNotFound />
  );
};
