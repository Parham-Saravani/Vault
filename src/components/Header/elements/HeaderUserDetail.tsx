"use client";

import useUserData from "@/stores/useUserData";
import { AlertCircle, ChevronDown } from "lucide-react";
import DropDown from "./DropDown";
import { useEffect, useState } from "react";
import axiosInstance from "@/services/instance";
import { useRouter } from "next/navigation";

function HeaderUserDetail() {
  const router = useRouter();
  const userData = useUserData((state) => state.userData);
  const setUserData = useUserData((state) => state.setUserData);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const res = axiosInstance("/api/auth/me");
        const data = await res;
        setUserData(data.data[0]);
      } catch (error) {
        setError(true);
      } finally {
        setIsLoading(false);
      }
    })();
  }, []);

  if (error) {
    return (
      <div className="flex items-center gap-3 relative  rounded-xl px-2 py-1">
        <div className="size-11 max-sm:size-10.5 rounded-full bg-red-600/30 flex items-center justify-center text-Ink">
          <AlertCircle className="text-red-600 max-sm:size-5.5" />
        </div>

        <div>
          <p className="font-inter text-sm max-sm:text-[13px] font-semibold text-red-600">
            Profile unavailable
          </p>

          <button
            onClick={() => router.refresh()}
            className="font-inter text-xs text-teal-primary hover:underline cursor-pointer mt-1"
          >
            Try again
          </button>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="group flex items-center gap-4 relative">
        <div className="w-11 h-11 rounded-full bg-gray-400 animate-pulse"></div>
        <div>
          <p className="max-sm:hidden bg-gray-400 animate-pulse w-20 h-4 rounded-md"></p>
          <p className="max-sm:hidden bg-gray-400 animate-pulse w-13 h-4 rounded-md mt-1"></p>
        </div>
      </div>
    );
  }
  
  return (
    <div className="group flex items-center gap-3 relative">
      <button className="w-11 h-11 bg-[#CFE5DF] cursor-pointer rounded-full flex justify-center items-center text-Ink font-inter font-bold text-sm">
        {userData?.fullName[0].toLocaleUpperCase()}
      </button>
      {/* <Image
        className="object-cover rounded-full"
        width={44}
        height={44}
        src={"https://avatars.githubusercontent.com/u/192693592?s=60&v=4"}
        alt="user-profile-image"
      /> */}
      <button className="flex items-center gap-1.5 cursor-pointer max-sm:hidden">
        <div>
          <p className="font-inter text-[15px] font-semibold truncate max-w-35">
            {userData?.fullName}
          </p>
          <p className="font-inter text-xs w-fit">
            {userData?.subscription === "free" ? "Free Tier" : "Premium"}
          </p>
        </div>
        <ChevronDown className="text-text-mute size-5" />
      </button>
      <DropDown />
    </div>
  );
}

export default HeaderUserDetail;
