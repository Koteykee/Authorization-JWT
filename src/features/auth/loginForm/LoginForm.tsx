import styles from "./LoginForm.module.css";

export const LoginForm = () => {
  return (
    <form onSubmit={onLogin}>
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
      <p v-if="errorMessage" className={styles["error"]}>
        {errorMessage}
      </p>
      <button type="submit" className={styles["btn"]}>
        Login
      </button>
    </form>
  );
};
