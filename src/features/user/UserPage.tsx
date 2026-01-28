import { useEffect, useState } from "react";
import { useUserStore } from "../../stores/useUserStore";
import axios from "axios";

import { Layout } from "../../components/Layout";
import { UserInfo } from "./userInfo/UserInfo";
import type { User } from "../../api/user.api";

export const UserPage = () => {
  const { getUserProfile } = useUserStore();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const getUser = async () => {
      try {
        const data = await getUserProfile();
        if (data) {
          setUser(data);
        }
      } catch (err: unknown) {
        if (axios.isAxiosError(err)) {
          console.log(err.response?.data?.error || "Ошибка авторизации");
        } else {
          console.log("Неизвестная ошибка:", err);
        }
      }
    };

    getUser();
  }, []);

  return <Layout>{user && <UserInfo user={user} />}</Layout>;
};
