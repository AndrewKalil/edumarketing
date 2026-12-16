export interface NavLinkItem {
  label: string;
  to: string;
}

export interface NavGroup {
  id: string;
  label: string;
  // Where the group name goes without JavaScript, and what marks the group as the current section.
  to: string;
  paths: string[];
  links: NavLinkItem[];
}

export interface NavigationGroupsParams {
  athleticsLabel: string;
  // The Joining a team section only exists when staff turn it on and write its text.
  hasJoinSection: boolean;
  // Book lists exist, so the Resources menu links to them.
  hasBookLists: boolean;
  // The About page lists founders and the ministry team, so the About menu links to them.
  hasMinistry: boolean;
  // A handbook is uploaded, so the Resources menu links to its section.
  hasHandbooks: boolean;
  // One link per top-level division, to its section on the Academics page.
  divisionLinks: NavLinkItem[];
}
