"use client";

import type { MenuNavigationButtonProps } from "@/types/type";
import {
  Clock,
  CloudUpload,
  LayoutGrid,
  LucideIcon,
  Settings,
  Star,
  Trash,
  Users,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const icons: Record<string, LucideIcon> = {
  LayoutGrid: LayoutGrid,
  CloudUpload: CloudUpload,
  Users: Users,
  Clock: Clock,
  Star: Star,
  Trash: Trash,
  Settings: Settings,
};

function Icon({ name }: { name: string }) {
  const Icon = icons[name];
  return <Icon className="text-inherit size-5 max-lg:size-5.5"/>;
}

function MenuNavigationButton({
  iconName,
  title,
  href,
}: MenuNavigationButtonProps) {
  const pathname = usePathname();

  return (
    <Link
      href={href}
      className={`flex items-center text-sm font-inter px-3 max-lg:px-2 rounded-md h-11.25 max-lg:h-10 leading-11.5 mt-1 w-full ${pathname === href ? "bg-Ink-shade700 text-brass-accent" : "text-text-mute"} hover:bg-Ink-shade700 transition-colors duration-300`}
    >
      {<Icon name={iconName} />}
      <p className={`${pathname === href ? "text-surface" : 'text-sidebar-text'} ml-3 max-lg:hidden`}>{title}</p>
    </Link>
  );
}

export default MenuNavigationButton;
