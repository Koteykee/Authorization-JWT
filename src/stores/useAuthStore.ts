import { create } from "zustand";

import { jwtDecode } from "jwt-decode";
import { loginUser, registerUser } from "../api/auth.api";

export interface DecodedToken {
  id: number;
  username: string;
}

interface AuthStore {
  token: string | null;
  userInfo: DecodedToken | null;
  isAuthenticated: boolean;

  setToken: (token: string) => void;
  logout: () => void;
  login: (username: string, password: string) => Promise<void>;
  register: (
    username: string,
    password: string,
  ) => Promise<{ message: string }>;
}

const decodeToken = (token: string): DecodedToken | null => {
  try {
    const decoded = jwtDecode<DecodedToken>(token);
    return { id: decoded.id, username: decoded.username };
  } catch (err) {
    console.error("Ошибка при декодировании токена:", err);
    return null;
  }
};

export const useAuthStore = create<AuthStore>((set, get) => {
  const storedToken = localStorage.getItem("token");
  const decodedUser = storedToken ? decodeToken(storedToken) : null;

  return {
    token: decodedUser ? storedToken : null,
    userInfo: decodedUser,
    isAuthenticated: !!decodedUser,

    setToken: (newToken) => {
      const decoded = decodeToken(newToken);
      if (!decoded) {
        get().logout();
        return;
      }

      localStorage.setItem("token", newToken);

      set({
        token: newToken,
        userInfo: decoded,
        isAuthenticated: true,
      });
    },

    logout: () => {
      localStorage.removeItem("token");
      set({
        token: null,
        userInfo: null,
        isAuthenticated: false,
      });
    },

    login: async (username, password) => {
      const data = await loginUser(username, password);
      get().setToken(data.token);
    },

    register: async (username, password) => {
      const data = await registerUser(username, password);
      return data;
    },
  };
});

//трайкетч добавить и ретурн в конец перенести
