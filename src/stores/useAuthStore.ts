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

export const useAuthStore = create<AuthStore>((set) => {
  const storedToken = localStorage.getItem("token");
  const decodedUser = storedToken ? decodeToken(storedToken) : null;

  const logout = () => {
    localStorage.removeItem("token");
    set({
      token: null,
      userInfo: null,
      isAuthenticated: false,
    });
  };

  const setToken = (newToken: string) => {
    const decoded = decodeToken(newToken);
    if (!decoded) {
      logout();
      return;
    }

    localStorage.setItem("token", newToken);

    set({
      token: newToken,
      userInfo: decoded,
      isAuthenticated: true,
    });
  };

  const login = async (username: string, password: string) => {
    try {
      const data = await loginUser(username, password);
      setToken(data.token);
    } catch (error) {
      console.log(error);
      throw error;
    }
  };

  const register = async (username: string, password: string) => {
    try {
      const data = await registerUser(username, password);
      return data;
    } catch (error) {
      console.log(error);
      throw error;
    }
  };

  return {
    token: decodedUser ? storedToken : null,
    userInfo: decodedUser,
    isAuthenticated: !!decodedUser,

    setToken,
    logout,
    login,
    register,
  };
});
