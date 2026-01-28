import { Navigate, Outlet } from "react-router-dom";
import toast from "react-hot-toast";

export function AuthGuard() {
  const token = localStorage.getItem("token");

  if (!token) {
    toast.error("Необходимо авторизоваться");
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}
