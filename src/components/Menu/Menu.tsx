import { MenuItem } from "@/types/type";
import MenuNavigationButton from "./elements/MenuNavigationButton";
import { LucideIcon } from "lucide-react";
import dynamic from "next/dynamic";
import Image from "next/image";

const menuBtns: MenuItem[] = [
  {
    icon: "LayoutGrid",
    title: "Overview",
    href: "/",
  },
  {
    icon: "Folder",
    title: "My Files",
    href: "/files",
  },
  {
    icon: "Users",
    title: "Shared Files",
    href: "/share",
  },
  {
    icon: "Clock",
    title: "Recent",
    href: "/recent",
  },
  {
    icon: "Star",
    title: "Starred",
    href: "/starred",
  },
  {
    icon: "Trash",
    title: "Trash",
    href: "/trash",
  },
  {
    icon: "Settings",
    title: "Settings",
    href: "/settings",
  },
];

function Menu() {
  return (
    <div className="flex flex-col items-center bg-Ink h-full w-68.75 px-4 py-6">
      <div className="flex gap-2 mb-8 w-full">
        <Image src={"/app-icon.svg"} width={35} height={35} alt={'app logo'}/>
        <h3 className="font-gortesk font-bold text-surface text-[22px]">
          Vault
        </h3>
      </div>
      <ul className="flex flex-col w-full">
        {menuBtns.map((item, index) => (
          <MenuNavigationButton
            key={index}
            title={item.title}
            href={item.href}
          ></MenuNavigationButton>
        ))}
      </ul>
    </div>
  );
}

export default Menu;
