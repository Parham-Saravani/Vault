"use client";

import useUserData from "@/stores/useUserData";
import { ChevronDown } from "lucide-react";
import DropDown from "./DropDown";
import { useEffect } from "react";
import axiosInstance from "@/services/instance";

function HeaderUserDetail() {
  const userData = useUserData((state) => state.userData);

  return (
    <div className="group flex items-center gap-4 relative">
      <button className="w-11 h-11 bg-[#CFE5DF] cursor-pointer rounded-full flex justify-center items-center text-Ink font-inter font-bold text-sm">
        AM
      </button>
      {/* <Image
        className="object-cover rounded-full"
        width={44}
        height={44}
        src={"https://avatars.githubusercontent.com/u/192693592?s=60&v=4"}
        alt="user-profile-image"
      /> */}
      <button className="flex items-center gap-1 cursor-pointer max-sm:hidden">
        <p className="font-inter text-[15px] font-semibold">Alex Morgan</p>
        <ChevronDown className="text-text-mute size-5" />
      </button>
      <DropDown />
    </div>
  );
}

export default HeaderUserDetail;
