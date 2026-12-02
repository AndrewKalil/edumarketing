import { ATHLETICS_FALLBACK_LABEL, AppRoute } from "~constants";
import { QUICK_LINKS_COPY } from "~constants/copy/home";
import type { School } from "~services";

export const getQuickLinks = (school: School) => {
  const { admissionsYearLabel, athleticsName } = school;
  const { admissions, calendar, uniforms, athletics } = QUICK_LINKS_COPY;
  return [
    {
      title: admissions.title,
      detail: admissionsYearLabel ? `${admissions.detailPrefix} ${admissionsYearLabel}` : null,
      to: AppRoute.Admissions,
    },
    { title: calendar.title, detail: calendar.detail, to: AppRoute.Calendar },
    { title: uniforms.title, detail: uniforms.detail, to: `${AppRoute.Resources}#uniforms` },
    { title: athleticsName ?? ATHLETICS_FALLBACK_LABEL, detail: athletics.detail, to: AppRoute.Athletics },
  ];
};
