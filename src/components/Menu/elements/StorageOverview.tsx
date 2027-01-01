import calculateSize from "@/lib/calculateFileSize";
import { takeUserStorage } from "@/lib/query";
import { ArrowRight } from "lucide-react";
import { cookies } from "next/headers";
import { connection } from "next/server";

async function StorageOverview() {
  await connection();
  const cookie = await cookies();
  const token = cookie.get("auth-token");
  if (!token) return;
  const data = await takeUserStorage(token.value);
  const availableStorage = calculateSize(data.total - data.used);
  const percent = Math.floor((data.used / data.total) * 100);
  console.log(percent);

  const used = calculateSize(data.used);
  const total = calculateSize(data.total, false);

  return (
    <div className="max-lg:hidden w-full space-y-1 mt-10 rounded-xl font-inter py-4 px-3 bg-Ink-shade700">
      <p className="text-text-mute text-xs font-medium">Storage</p>
      <h4 className="text-surface font-semibold text-[16px]">
        {used} of {total}
      </h4>
      <span className="w-full mt-2 rounded-xl block h-2 bg-[#2B5054]">
        <span
          className="h-2 bg-brass-accent block rounded-xl"
          style={{ width: percent }}
        ></span>
      </span>
      <p className="text-xs mt-2.5 text-sidebar-text">
        {availableStorage} available
      </p>
      <div className="flex gap-1 hover:text-brass-accent/85 transition-colors duration-300 cursor-pointer text-[14px] mt-2 items-center text-brass-accent font-gortesk font-bold">
        <p>Upgrade plan</p>
        <ArrowRight className="size-4.5" />
      </div>
    </div>
  );
}

export default StorageOverview;
