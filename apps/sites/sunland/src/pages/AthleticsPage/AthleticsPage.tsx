import { PageHead, Photo, PhotoRatio } from "~components";
import { ATHLETICS_COPY, ATHLETICS_PHOTO } from "~constants/copy/athletics";
import { useSchool } from "~providers";
import ui from "~styles/ui.module.scss";

import { useAthleticsPage } from "./AthleticsPage.hooks";
import { getAthleticsLabel } from "./AthleticsPage.utils";
import { HonoursSection } from "./HonoursSection";
import { JoinSection } from "./JoinSection";
import { TeamsSection } from "./TeamsSection";

export const AthleticsPage = () => {
  const { teams, years, permissionForm } = useAthleticsPage();
  const { athleticsName } = useSchool();
  const label = getAthleticsLabel(athleticsName);

  return (
    <>
      <PageHead current={label} lede={ATHLETICS_COPY.lede} title={athleticsName?.trim() || ATHLETICS_COPY.title} />
      <div className={ui.wrap}>
        <Photo
          alt={ATHLETICS_PHOTO.alt}
          caption={ATHLETICS_PHOTO.caption}
          position={ATHLETICS_PHOTO.position}
          ratio={PhotoRatio.Hero}
          sizes="(max-width: 1240px) 100vw, 1144px"
          src={ATHLETICS_PHOTO.src}
        />
      </div>
      <HonoursSection years={years} />
      <TeamsSection teams={teams} />
      <JoinSection form={permissionForm} />
    </>
  );
};
