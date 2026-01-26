import { create } from "zustand";

import { getAuthUser } from "../api/user.api";

export const useUserStore = create(() => ({
  getUserProfile: async () => {
    const data = await getAuthUser();

    return data;
  },
}));
