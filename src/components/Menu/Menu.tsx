import { MenuItem } from "@/types/type";
import MenuNavigationButton from "./elements/MenuNavigationButton";
import Image from "next/image";
import StorageOverview from "./elements/StorageOverview";
import { Suspense } from "react";
import StorageOverviewSkeleton from "../Skeletons/StorageOverviewSkeleton";

const menuBtns: MenuItem[] = [
  {
    icon: "LayoutGrid",
    title: "Overview",
    href: "/",
  },
  {
    icon: "CloudUpload",
    title: "Upload",
    href: "/upload",
  },
  {
    icon: "Settings",
    title: "Settings",
    href: "/settings",
  },
];

function Menu() {
  return (
    <div className="z-50 flex justify-between flex-col items-center bg-Ink h-full w-68.75 px-4 py-6 max-md:hidden max-lg:w-18">
      <div className="w-full">
        <div className="flex items-center gap-2 mb-8 w-full">
          <Image
            src={"/app-icon.svg"}
            width={40}
            height={40}
            alt={"app logo"}
          />
          <h3 className="font-gortesk font-bold text-surface max-lg:hidden text-[22px]">
            Vault
          </h3>
        </div>
        <ul className="flex flex-col w-full">
          {menuBtns.map((item, index) => (
            <MenuNavigationButton
              key={index}
              iconName={item.icon}
              title={item.title}
              href={item.href}
            ></MenuNavigationButton>
          ))}
        </ul>
      </div>
      <Suspense fallback={<StorageOverviewSkeleton />}>
        <StorageOverview />
      </Suspense>
    </div>
  );
}

export default Menu;
