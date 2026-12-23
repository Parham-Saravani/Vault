import { Menu } from "lucide-react";
import Image from "next/image";

function HeaderMobileMenu() {
  return (
    <div className="gap-3 hidden max-md:flex items-center">
      <Menu className="text-Ink size-6 cursor-pointer" />
      <div className="flex items-center gap-2">
        <Image src={"/app-icon.svg"} width={35} height={35} alt={"app logo"} />
        <h3 className="font-gortesk font-bold text-Ink text-[22px]">Vault</h3>
      </div>
    </div>
  );
}

export default HeaderMobileMenu;
