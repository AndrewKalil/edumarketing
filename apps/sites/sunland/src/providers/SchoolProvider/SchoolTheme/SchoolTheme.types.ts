import type { School } from "~services";

export interface SchoolThemeProps {
  school: School;
}

export interface DocumentHeadInput {
  school: School;
  pageTitle?: string;
}

export interface DocumentHead {
  title: string;
  themeCss: string;
  themeColor: string;
  faviconUrl: string | null;
}
