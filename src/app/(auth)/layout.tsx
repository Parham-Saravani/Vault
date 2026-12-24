import Image from "next/image";
import { ReactNode } from "react";

function layout({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-screen w-full">
      <div className="bg-Ink w-150 max-xl:w-120 max-lg:w-85 h-full flex flex-col justify-between p-14 max-md:hidden">
        <div className="flex items-center gap-2 mb-8 w-full">
          <Image
            src={"/app-icon.svg"}
            width={40}
            height={40}
            alt={"app logo"}
          />
          <h3 className="font-gortesk font-bold text-surface text-[22px]">
            Vault
          </h3>
        </div>
        <div>
          <h2 className="font-gortesk font-bold text-5xl max-lg:text-4xl text-surface">
            Your files, safe and within reach.
          </h2>
          <p className="font-inter text-lg max-lg:text-sm text-sidebar-text mt-3">
            Store, share, and recover your work from any device.
          </p>
        </div>
        <p className="text-brass-accent font-inter text-sm max-lg:text-xs">
          Encrypted in transit and at rest
        </p>
      </div>

      <div className="flex items-center justify-center h-full flex-1 max-sm:px-8">
        {children}
      </div>
    </div>
  );
}

export default layout;
