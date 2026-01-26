import styles from "./RegistrationForm.module.css";

export const RegistrationForm = () => {
  return (
    <form onSubmit={onRegister}>
      <label htmlFor="username" className={styles["text"]}>
        Username
      </label>
      <input
        v-model="username"
        v-bind="usernameAttrs"
        id="username"
        type="text"
        className={styles["input"]}
      />
      <div className={styles["error"]}>{errors.username}</div>
      <label htmlFor="password" className={styles["text"]}>
        Password
      </label>
      <input
        v-model="password"
        v-bind="passwordAttrs"
        id="password"
        type="password"
        className={styles["input"]}
      />
      <div className={styles["error"]}>{errors.password}</div>
      <label htmlFor="confirm-password" className={styles["text"]}>
        Confirm password
      </label>
      <input
        v-model="confirmPassword"
        v-bind="confirmPasswordAttrs"
        id="confirm-password"
        type="password"
        className={styles["input"]}
      />
      <div className={styles["error"]}>{errors.confirmPassword}</div>
      <p v-if="errorMessage" className={styles["error"]}>
        {errorMessage}
      </p>
      <p v-if="message" className={styles["message"]}>
        {message}
      </p>
      <button type="submit" className={styles["btn"]}>
        Register
      </button>
    </form>
  );
};
