import { Link, useNavigate } from "react-router-dom";

import { useAuthStore } from "../../stores/useAuthStore";
import { LoginModal } from "../../features/auth/LoginModal";
import { RegistrationModal } from "../../features/auth/RegistrationModal";
import styles from "./Header.module.css";

export const Header = () => {
  const navigate = useNavigate();
  const { isAuthenticated, logout } = useAuthStore();

  const onLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className={styles["nav"]}>
      {!isAuthenticated && (
        <div className={styles["wrapper"]}>
          <LoginModal />
          <RegistrationModal />
        </div>
      )}
      {isAuthenticated && (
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
