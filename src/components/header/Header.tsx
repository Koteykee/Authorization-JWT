import { Link } from "react-router-dom";

import { LoginModal } from "../../features/auth/LoginModal";
import { RegistrationModal } from "../../features/auth/RegistrationModal";
import styles from "./Header.module.css";

export const Header = () => {
  return (
    <nav className={styles["nav"]}>
      {!auth.isAuthenticated && (
        <div className={styles["wrapper"]}>
          <LoginModal />
          <RegistrationModal />
        </div>
      )}
      {auth.isAuthenticated && (
        <div className={styles["wrapper"]}>
          <Link to={"/user"}>
            <p className={styles["nav-item"]}>User Info</p>
          </Link>
          <p onClick={onLogout} className={styles["nav-item"]}>
            Logout
          </p>
        </div>
      )}
    </nav>
  );
};
