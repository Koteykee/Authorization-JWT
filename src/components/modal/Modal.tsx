import styles from "./Modal.module.css";

export const Modal = () => {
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
          <slot close={toggleModal}></slot>
        </div>
      )}
    </>
  );
};
