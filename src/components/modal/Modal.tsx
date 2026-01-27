import { useState, type ReactNode } from "react";

import styles from "./Modal.module.css";

interface ModalProps {
  title: string;
  children: (props: { close: () => void }) => ReactNode;
  onClose?: () => void;
}

export const Modal = ({ title, children, onClose }: ModalProps) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const toggleModal = () => {
    setIsOpen((prev) => {
      const newState = !prev;
      if (!newState && onClose) onClose();
      return newState;
    });
  };

  return (
    <>
      <button onClick={toggleModal} className={styles["btn"]}>
        {title}
      </button>
      {isOpen && (
        <div className={styles["darkness"]} onClick={toggleModal}></div>
      )}
      {isOpen && (
        <div className={styles["modal-wrapper"]}>
          {children({ close: toggleModal })}
        </div>
      )}
    </>
  );
};
