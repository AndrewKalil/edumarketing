import { PageHead, Photo, PhotoRatio } from "~components";
import { ABOUT_COPY, ABOUT_PHOTO } from "~constants/copy/about";
import ui from "~styles/ui.module.scss";

import { useAboutPage } from "./AboutPage.hooks";
import { HistorySection } from "./HistorySection";
import { LeadershipSection } from "./LeadershipSection";
import { MinistrySection } from "./MinistrySection";
import { PrinciplesSection } from "./PrinciplesSection";
import { ReasonsSection } from "./ReasonsSection";
import { ThemeQuote } from "./ThemeQuote";

export const AboutPage = () => {
  const { reasons, ministry, leadership, history, principles } = useAboutPage();

  return (
    <>
      <PageHead aside={<ThemeQuote />} current={ABOUT_COPY.crumb} lede={ABOUT_COPY.lede} title={ABOUT_COPY.title} />
      <div className={ui.wrap}>
        <Photo
          alt={ABOUT_PHOTO.alt}
          position={ABOUT_PHOTO.position}
          ratio={PhotoRatio.Hero}
          sizes="(max-width: 1240px) 100vw, 1144px"
          src={ABOUT_PHOTO.src}
        />
      </div>
      <ReasonsSection reasons={reasons} />
      <MinistrySection people={ministry} />
      <LeadershipSection rows={leadership} />
      <HistorySection items={history} />
      <PrinciplesSection principles={principles} />
    </>
  );
};
