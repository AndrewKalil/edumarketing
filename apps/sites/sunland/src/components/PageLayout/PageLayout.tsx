import { MAIN_CONTENT_ID } from "~constants";

import { Footer } from "../Footer";
import { Masthead } from "../Masthead";
import { SkipLink } from "../SkipLink";
import { TopBar } from "../TopBar";
import type { PageLayoutProps } from "./PageLayout.types";

export const PageLayout = (props: PageLayoutProps) => {
  const { children } = props;

  return (
    <>
      <SkipLink />
      <TopBar />
      <Masthead />
      <main id={MAIN_CONTENT_ID}>{children}</main>
      <Footer />
    </>
  );
};
