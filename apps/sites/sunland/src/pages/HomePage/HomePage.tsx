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
import { SchoolLeadership } from "./SchoolLeadership";
import { WelcomeSection } from "./WelcomeSection";

export const HomePage = () => {
  const { heroAnnouncements, events, schoolLeaders, students, welcome, mosaicPhotos, bands } = useHomePage();

  return (
    <>
      <Hero announcements={heroAnnouncements} />
      <QuickLinks />
      <IntroSection band={bands[HomeSectionId.Intro]} />
      {schoolLeaders.length > 0 && <SchoolLeadership band={bands[HomeSectionId.Admin]} groups={schoolLeaders} />}
      {students.length > 0 && <LeadershipStrip band={bands[HomeSectionId.Leadership]} students={students} />}
      {welcome && <WelcomeSection band={bands[HomeSectionId.Welcome]} announcement={welcome} />}
      {mosaicPhotos.length > 0 && <PhotoMosaic band={bands[HomeSectionId.Life]} photos={mosaicPhotos} />}
      <Section band={bands[HomeSectionId.Closing]} className={ui.grid2}>
        <AdmissionsTeaser />
        <ComingUp events={events} />
      </Section>
    </>
  );
};
