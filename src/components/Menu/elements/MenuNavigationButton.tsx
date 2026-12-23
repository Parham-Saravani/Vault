"use client";

import type { MenuNavigationButtonProps } from "@/types/type";
import Link from "next/link";
import { usePathname } from "next/navigation";

function MenuNavigationButton({
  title,
  href,
}: MenuNavigationButtonProps) {
  const pathname = usePathname();

  return (
    <Link
      href={href}
      className={`flex text-sm font-inter px-3 rounded-md h-11.25 leading-11.5 mt-1 w-full ${pathname === href ? "text-surface bg-Ink-shade700" : "text-sidebar-text"} hover:bg-Ink-shade700 transition-colors duration-300`}
    >
      <p className="ml-3">{title}</p>
    </Link>
  );
}

export default MenuNavigationButton;
