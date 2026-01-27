import { Modal } from "../../components/modal/Modal";
import { LoginForm } from "./loginForm/LoginForm";

export const LoginModal = () => {
  return (
    <Modal title="Login">
      {({ close }) => <LoginForm onSuccess={close} />}
    </Modal>
  );
};
