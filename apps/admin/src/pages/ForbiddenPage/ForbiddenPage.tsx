import { useCallback } from "react";
import { Button, Result } from "antd";
import { useNavigate } from "react-router-dom";

import { AppRoute } from "~constants";
import { ACCESS_COPY } from "~services";

export const ForbiddenPage = () => {
  const navigate = useNavigate();

  const onGoToDashboardHandler = useCallback(() => {
    navigate(AppRoute.Root);
  }, [navigate]);

  return (
    <Result
      status="403"
      title={ACCESS_COPY.forbiddenTitle}
      subTitle={ACCESS_COPY.forbiddenBody}
      extra={
        <Button type="primary" onClick={onGoToDashboardHandler}>
          {ACCESS_COPY.goToDashboard}
        </Button>
      }
    />
  );
};
