import type { School } from "~services";
import type { SocialPreview } from "~types";

export interface SchoolThemeProps {
  school: School;
}

export interface DocumentHeadInput {
  school: School;
  pageTitle?: string;
  social?: SocialPreview;
}

export interface DocumentHead {
  title: string;
  themeCss: string;
  themeColor: string;
  faviconUrl: string | null;
  siteName: string;
  social: SocialPreview | null;
}
