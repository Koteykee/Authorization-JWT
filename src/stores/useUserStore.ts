import { create } from "zustand";

import { getAuthUser } from "../api/user.api";

export const useUserStore = create(() => ({
  getUserProfile: async () => {
    try {
      const data = await getAuthUser();
      return data;
    } catch (error) {
      console.log(error);
    }
  },
}));
