import useUserData from "@/stores/useUserData";
import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";

function DropDown() {
  const router = useRouter();
  const userData = useUserData((state) => state.userData);

  return (
    <ul className="absolute right-0 top-12.5 z-50 w-56 rounded-xl border border-border bg-surface p-2 shadow-lg shadow-black/5 opacity-0 invisible scale-[0.98] transition-all duration-200 group-focus-within:visible group-focus-within:opacity-100 group-focus-within:scale-100">
      <li className="px-3 py-2.5 hidden max-sm:block">
        <h4 className="font-inter font-semibold text-sm w-32 text-Ink truncate">
          {userData?.fullName || "NA"}
        </h4>
        <p className="font-inter font-normal text-[12px] text-text-mute truncate">
          {userData?.email || "NA"}
        </p>
      </li>
      <li>
        <Link
          href={""}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-Ink transition-colors duration-300 hover:bg-background cursor-pointer hover:bg-teal-tint"
        >
          My profile
        </Link>
      </li>

      <li>
        <Link
          href={"settings"}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-Ink transition-colors hover:bg duration-300-background cursor-pointer hover:bg-teal-tint"
        >
          Account settings
        </Link>
      </li>

      <li>
        <Link
          href={""}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-Ink transition-colors duration-300 hover:bg-background cursor-pointer hover:bg-teal-tint"
        >
          Storage & plan
        </Link>
      </li>

      <li>
        <Link
          href={""}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-Ink transition-colors duration-300 hover:bg-background cursor-pointer hover:bg-teal-tint"
        >
          Help center
        </Link>
      </li>

      <li className="my-1 border-t border-border pt-1">
        <button
          onClick={async () => {
            try {
              const res = await axios.post("/api/auth/logout");
              if (res.data === "LOGOUT_SUCCESSFUL") {
                router.replace("/login");
              }
            } catch (error) {
            }
          }}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-red-500 transition-colors duration-300 hover:bg-[#FBEAE8] cursor-pointer"
        >
          Sign out
        </button>
      </li>
    </ul>
  );
}

export default DropDown;
