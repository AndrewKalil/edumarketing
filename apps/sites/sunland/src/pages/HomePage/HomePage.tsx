import { Section } from "~components";
import ui from "~styles/ui.module.scss";

import { AdmissionsTeaser } from "./AdmissionsTeaser";
import { ComingUp } from "./ComingUp";
import { Hero } from "./Hero";
import { HomeSectionId } from "./HomePage.constants";
import { useHomePage } from "./HomePage.hooks";
import { IntroSection } from "./IntroSection";
import { LeadershipStrip } from "./LeadershipStrip";
import { PhotoMosaic } from "./PhotoMosaic";
import { QuickLinks } from "./QuickLinks";
import { WelcomeSection } from "./WelcomeSection";

export const HomePage = () => {
  const { heroAnnouncements, events, students, principal, mosaicPhotos, bands } = useHomePage();

  return (
    <>
      <Hero announcements={heroAnnouncements} />
      <QuickLinks />
      <IntroSection band={bands[HomeSectionId.Intro]} />
      {students.length > 0 && <LeadershipStrip band={bands[HomeSectionId.Leadership]} students={students} />}
      {principal && <WelcomeSection band={bands[HomeSectionId.Welcome]} principal={principal} />}
      {mosaicPhotos.length > 0 && <PhotoMosaic band={bands[HomeSectionId.Life]} photos={mosaicPhotos} />}
      <Section band={bands[HomeSectionId.Closing]} className={ui.grid2}>
        <AdmissionsTeaser />
        <ComingUp events={events} />
      </Section>
    </>
  );
};
