import cn from "classnames";

import { SmartImage } from "~components";
import { TEAMS_COPY } from "~constants/copy/athletics";
import { getImageSrcSet, getImageUrl } from "~services";

import { useTeamBox } from "./TeamBox.hooks";
import styles from "./TeamBox.module.scss";
import { getCoachName } from "./TeamBox.utils";
import type { TeamBoxProps } from "./TeamBox.types";

// The team's photo always shows faintly behind the text, a little stronger on hover, on focus and when linked to.
export const TeamBox = (props: TeamBoxProps) => {
  const { team, isTargeted } = props;
  const { id, name, groupsText, imagePath, imagePosition } = team;
  const { ref, anchorId, tabIndex } = useTeamBox({ teamId: id, isTargeted, hasPhoto: Boolean(imagePath) });
  const coach = getCoachName(team);

  return (
    <div className={cn(styles.box, isTargeted && styles.targeted)} id={anchorId} ref={ref} tabIndex={tabIndex}>
      {imagePath && (
        <div aria-hidden="true" className={styles.background}>
          <SmartImage
            alt=""
            position={imagePosition}
            sizes="(max-width: 960px) 100vw, 370px"
            src={getImageUrl(imagePath)}
            srcSet={getImageSrcSet(imagePath)}
          />
        </div>
      )}
      <div className={styles.text}>
        <h3 className={styles.name}>{name}</h3>
        {groupsText && <p className={styles.line}>{groupsText}</p>}
        {coach && (
          <p className={styles.line}>
            {TEAMS_COPY.coach} {coach}
          </p>
        )}
      </div>
    </div>
  );
};
