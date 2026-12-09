import { Section } from "~components";
import ui from "~styles/ui.module.scss";

import { AdmissionsTeaser } from "./AdmissionsTeaser";
import { AnnouncementsCarousel } from "./AnnouncementsCarousel";
import { ComingUp } from "./ComingUp";
import { Hero } from "./Hero";
import { HomeSectionId } from "./HomePage.constants";
import { useHomePage } from "./HomePage.hooks";
import { IntroSection } from "./IntroSection";
import { LeadershipStrip } from "./LeadershipStrip";
import { NoticeStrip } from "./NoticeStrip";
import { PhotoMosaic } from "./PhotoMosaic";
import { QuickLinks } from "./QuickLinks";
import { WelcomeSection } from "./WelcomeSection";

export const HomePage = () => {
  const { announcements, pinned, events, students, principal, mosaicPhotos, bands } = useHomePage();

  return (
    <>
      {pinned && <NoticeStrip announcement={pinned} />}
      <Hero />
      <QuickLinks />
      <IntroSection band={bands[HomeSectionId.Intro]} />
      {students.length > 0 && <LeadershipStrip band={bands[HomeSectionId.Leadership]} students={students} />}
      {principal && <WelcomeSection band={bands[HomeSectionId.Welcome]} principal={principal} />}
      {mosaicPhotos.length > 0 && <PhotoMosaic band={bands[HomeSectionId.Life]} photos={mosaicPhotos} />}
      {announcements.length > 0 && (
        <AnnouncementsCarousel announcements={announcements} band={bands[HomeSectionId.Announcements]} />
      )}
      <Section band={bands[HomeSectionId.Closing]} className={ui.grid2}>
        <AdmissionsTeaser />
        <ComingUp events={events} />
      </Section>
    </>
  );
};
