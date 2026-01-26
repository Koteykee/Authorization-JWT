import { Modal } from "../../components/modal/Modal";
import { RegistrationForm } from "./registrationForm/RegistrationForm";

export const RegistrationModal = () => {
  return (
    <Modal title="Register">
      <template onDefault="{ close }">
        <RegistrationForm onSuccess="close" />
      </template>
    </Modal>
  );
};
