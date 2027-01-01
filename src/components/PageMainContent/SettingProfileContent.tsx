"use client";

import useUserData from "@/stores/useUserData";
import MainSection from "../MainSection";
import { useState } from "react";

function SettingProfileContent() {
  const userData = useUserData((state) => state.userData);
  const [fullName, setFullname] = useState(userData?.fullName);
  console.log(userData);

  return (
    <MainSection title="Profile">
      <div className="font-inter px-4 h-13 border-t border-border flex items-center justify-between">
        <p className="text-Ink font-medium text-[13px]">Full name</p>
        <input
          value={fullName || ""}
          onChange={(event) => setFullname(event.target.value)}
          type="text"
          className="text-Ink border-border bg-surface border rounded-lg px-2 h-8.5 w-60 outline-none text-xs"
        />
      </div>
      <div className="font-inter px-4 h-13 border-t border-border flex items-center justify-between">
        <p className="text-Ink font-medium text-[13px]">Profile photo</p>
        <label
          htmlFor="profile_image"
          className="cursor-pointer text-surface active:scale-95 transition-all duration-300 bg-teal-primary font-inter font-semibold text-xs px-3.5 py-2 rounded-lg hover:bg-teal-hover"
        >
          Upload
        </label>
        <input
          id="profile_image"
          onChange={(event) => {
            const files = event.target.files;
            if (!files) return;
          }}
          hidden
          accept="image/*"
          type="file"
        />
      </div>
    </MainSection>
  );
}

export default SettingProfileContent;
