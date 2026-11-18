import { useCallback } from "react";
import { Button, Result } from "antd";
import { useNavigate } from "react-router-dom";

import { AppRoute } from "~constants";

import { NOT_FOUND_COPY } from "./NotFoundPage.constants";

export const NotFoundPage = () => {
  const navigate = useNavigate();

  const onGoHomeHandler = useCallback(() => {
    navigate(AppRoute.Root);
  }, [navigate]);

  return (
    <Result
      status="404"
      title={NOT_FOUND_COPY.title}
      subTitle={NOT_FOUND_COPY.body}
      extra={
        <Button type="primary" onClick={onGoHomeHandler}>
          {NOT_FOUND_COPY.action}
        </Button>
      }
    />
  );
};
