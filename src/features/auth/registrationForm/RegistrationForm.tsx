import { useState } from "react";
import axios from "axios";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import toast from "react-hot-toast";
import { useAuthStore } from "../../../stores/useAuthStore";
import {
  registrationSchema,
  type RegistrationFormData,
} from "./registration.schema";
import styles from "./RegistrationForm.module.css";

interface RegistrationFormProps {
  onSuccess: () => void;
}

export const RegistrationForm: React.FC<RegistrationFormProps> = ({
  onSuccess,
}) => {
  const {
    register: registerUser,
    handleSubmit,
    formState: { errors },
  } = useForm<RegistrationFormData>({
    resolver: zodResolver(registrationSchema),
    mode: "onChange",
  });

  const { register } = useAuthStore();
  const [error, setError] = useState<string>("");
  const [message, setMessage] = useState<string>("");

  const onRegistration = async (data: RegistrationFormData) => {
    setError("");
    setMessage("");

    try {
      const response = await register(data.username, data.password);
      setMessage(response.message);
      onSuccess();
      toast.success(response.message);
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
    <form onSubmit={handleSubmit(onRegistration)} className={styles["form"]}>
      <label htmlFor="username" className={styles["text"]}>
        Username
      </label>
      <input
        {...registerUser("username")}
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
        {...registerUser("password")}
        id="password"
        type="password"
        className={styles["input"]}
      />
      {errors.password && (
        <div className={styles["error"]}>{errors.password.message}</div>
      )}
      <label htmlFor="confirm-password" className={styles["text"]}>
        Confirm password
      </label>
      <input
        {...registerUser("confirmPassword")}
        id="confirm-password"
        type="password"
        className={styles["input"]}
      />
      {errors.confirmPassword && (
        <div className={styles["error"]}>{errors.confirmPassword.message}</div>
      )}
      {error !== "" && <p className={styles["error"]}>{error}</p>}
      {message !== "" && <p className={styles["error"]}>{message}</p>}
      <button className={styles["btn"]}>Register</button>
    </form>
  );
};
