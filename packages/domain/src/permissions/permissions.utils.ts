import { MemberRole } from "../enums";
import { NAVIGATION_GROUP_LABELS } from "./permissions.constants";
import { NavigationGroup } from "./permissions.types";
import type { Membership, NavigationGroupView, NavigationItem } from "./permissions.types";

export const hasRole = (membership: Membership, role: MemberRole): boolean =>
  membership.role !== null && membership.role === `${role}`;

export const isSectionEditor = (membership: Membership): boolean =>
  hasRole(membership, MemberRole.SectionEditor);

// Items arrive in sidebar order, so groups keep first-seen order. Flat lists carry one unlabeled group.
export const groupNavigationItems = (items: NavigationItem[], isFlat: boolean): NavigationGroupView[] => {
  if (isFlat) {
    return items.length > 0
      ? [{ group: NavigationGroup.Overview, label: "", items }]
      : [];
  }

  const groupViews: NavigationGroupView[] = [];
  items.forEach((item) => {
    const existingGroup = groupViews.find((groupView) => groupView.group === item.group);
    if (existingGroup) {
      existingGroup.items.push(item);
      return;
    }
    groupViews.push({ group: item.group, label: NAVIGATION_GROUP_LABELS[item.group], items: [item] });
  });
  return groupViews;
};
