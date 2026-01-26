import { Modal } from "../../components/modal/Modal";
import { LoginForm } from "./loginForm/LoginForm";

export const LoginModal = () => {
  return (
    <Modal title="Login">
      <template onDefault="{ close }">
        <LoginForm onSuccess={close} />
      </template>
    </Modal>
  );
};
