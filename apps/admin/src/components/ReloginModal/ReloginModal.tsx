import { Modal } from "antd";

import { LoginForm } from "~components/LoginForm";
import { MagicLinkSent } from "~components/MagicLinkSent";
import { useSession } from "~providers";

import { useReloginModal } from "./ReloginModal.hooks";

export const ReloginModal = () => {
  const { isSessionExpired, user } = useSession();
  const { sentToEmail, onMagicLinkSentHandler, onUseDifferentEmailHandler } =
    useReloginModal();

  return (
    <Modal
      open={isSessionExpired}
      title="Your session ended. Sign in to continue."
      footer={null}
      closable={false}
      mask={{ closable: false }}
      keyboard={false}
      destroyOnHidden
    >
      {sentToEmail ? (
        <MagicLinkSent
          email={sentToEmail}
          onUseDifferentEmail={onUseDifferentEmailHandler}
        />
      ) : (
        <LoginForm
          initialEmail={user?.email}
          onMagicLinkSent={onMagicLinkSentHandler}
        />
      )}
    </Modal>
  );
};
