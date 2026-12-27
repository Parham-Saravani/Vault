import { useUserDataData } from "@/types/type";
import { userAgent } from "next/server";
import { create } from "zustand";
import { persist } from "zustand/middleware";



const useUserData = create<useUserDataData>()(
  persist(
    (set) => ({
      userData: null,
      setUserData: (data) => set({ userData: data }),
    }),
    {
      name: "userData",
      partialize: (data) => {
        userData: data.userData;
      },
    },
  ),
);

export default useUserData;
