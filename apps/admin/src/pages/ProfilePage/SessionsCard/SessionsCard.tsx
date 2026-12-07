import { Button } from "antd";

import { CardSection } from "~components";

import { SESSIONS_CARD_COPY } from "./SessionsCard.constants";
import { useSessionsCard } from "./SessionsCard.hooks";

export const SessionsCard = () => {
  const { isSigningOut, onSignOutEverywhereHandler } = useSessionsCard();

  return (
    <CardSection title={SESSIONS_CARD_COPY.title} description={SESSIONS_CARD_COPY.description}>
      <div>
        <Button danger loading={isSigningOut} onClick={onSignOutEverywhereHandler}>
          {SESSIONS_CARD_COPY.submit}
        </Button>
      </div>
    </CardSection>
  );
};
