import { Button, Result } from "antd";
import { Link } from "react-router-dom";

import { AppRoute } from "~constants";

import { SCHOOL_DETAIL_COPY } from "../SchoolDetailPage.constants";

export const SchoolNotFound = () => (
  <Result
    status="404"
    title={SCHOOL_DETAIL_COPY.notFoundTitle}
    subTitle={SCHOOL_DETAIL_COPY.notFoundBody}
    extra={
      <Link to={AppRoute.PlatformSchools}>
        <Button type="primary">{SCHOOL_DETAIL_COPY.back}</Button>
      </Link>
    }
  />
);
