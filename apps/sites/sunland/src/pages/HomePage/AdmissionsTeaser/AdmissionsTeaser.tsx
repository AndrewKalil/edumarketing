import { Link } from "react-router-dom";

import { ADMISSIONS_TEASER_COPY } from "~constants/copy/home";
import { useSchool } from "~providers";
import ui from "~styles/ui.module.scss";

export const AdmissionsTeaser = () => {
  const { admissionsYearLabel } = useSchool();
  const { heading, body, link } = ADMISSIONS_TEASER_COPY;

  return (
    <div>
      <h2 className={ui.h3Large}>{admissionsYearLabel ? `${heading} for ${admissionsYearLabel}` : heading}</h2>
      <p>{body}</p>
      <p>
        <Link className={ui.more} to={link.to}>
          {link.label}
        </Link>
      </p>
    </div>
  );
};
