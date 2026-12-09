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
  // One link per top-level division, to its section on the Academics page.
  divisionLinks: NavLinkItem[];
}
