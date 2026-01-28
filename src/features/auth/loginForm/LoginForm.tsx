import { useState } from "react";
import axios from "axios";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import toast from "react-hot-toast";
import { useAuthStore } from "../../../stores/useAuthStore";
import { loginSchema, type LoginFormData } from "./login.schema";
import styles from "./LoginForm.module.css";

interface LoginFormProps {
  onSuccess: () => void;
}

export const LoginForm: React.FC<LoginFormProps> = ({ onSuccess }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    mode: "onChange",
  });

  const { login } = useAuthStore();
  const [error, setError] = useState<string>("");

  const onLogin = async (data: LoginFormData) => {
    setError("");

    try {
      await login(data.username, data.password);
      onSuccess();
      toast.success("Добро пожаловать!");
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        setError(err.response?.data?.error || "Authorization error");
      } else {
        console.log("Unknown error:", err);
        setError("Unknown error");
      }
    }
  };

  return (
    <form onSubmit={handleSubmit(onLogin)} className={styles["form"]}>
      <label htmlFor="username" className={styles["text"]}>
        Username
      </label>
      <input
        {...register("username")}
        id="username"
        type="text"
        className={styles["input"]}
      />
      {errors.username && (
        <div className={styles["error"]}>{errors.username.message}</div>
      )}
      <label htmlFor="password" className={styles["text"]}>
        Password
      </label>
      <input
        {...register("password")}
        id="password"
        type="password"
        className={styles["input"]}
      />
      {errors.password && (
        <div className={styles["error"]}>{errors.password.message}</div>
      )}
      {error !== "" && <p className={styles["error"]}>{error}</p>}
      <button className={styles["btn"]}>Login</button>
    </form>
  );
};
