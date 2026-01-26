import styles from "./UserInfo.module.css";

export const UserInfo = () => {
  return (
    <div className={styles["container"]}>
      <div className={styles["wrapper"]}>
        <div className={styles["center-items"]}>
          <img src={user.avatar} alt="Avatar" />
          <h3 className={styles["username"]}>{user.username}</h3>
        </div>
        <div className={styles["left-items"]}>
          <p className={styles["about-title"]}>About:</p>
          <p className={styles["about"]}>{user.about}</p>
        </div>
      </div>
    </div>
  );
};
