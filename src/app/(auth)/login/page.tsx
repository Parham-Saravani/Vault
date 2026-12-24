import AuthHeader from "@/components/Auth/AuthHeader";
import AuthInput from "@/components/Auth/AuthInput";
import Link from "next/link";
import { Metadata } from "next";
import Image from "next/image";

const inputs = [
  {
    label: "Email",
    placeholder: "you@company.com",
    type: "text",
  },
  {
    label: "Password",
    placeholder: "Enter your password",
    type: "password",
  },
];
export const metadata: Metadata = {
  title: "Login",
};
function page() {
  return (
    <div className="w-110 max-lg:w-95 max-md:w-110 max-sm:w-full animate-entry">
      <div className="max-md:flex items-center gap-2 mb-8 w-full hidden">
        <Image src={"/app-icon.svg"} width={40} height={40} alt={"app logo"} />
        <h3 className="font-gortesk font-bold text-Ink text-[22px]">Vault</h3>
      </div>
      <AuthHeader
        title="Welcome back"
        decription="Sign in to continue to your workspace."
      />

      <div className="flex flex-col mt-5 gap-2 mb-3">
        {inputs.map((item, index) => (
          <AuthInput key={index} {...item} />
        ))}
      </div>

      <Link
        href={"/forgot-password"}
        className="mt-2 hover:underline font-inter text-[13px] gap-1 cursor-pointer text-teal-primary hover:text-teal-hover transition-colors duration-300 w-full flex justify-end"
        replace
      >
        Forgot password?
      </Link>

      <div className="my-4 space-y-3">
        <button className="w-full bg-teal-primary hover:bg-teal-hover transition-colors duration-300 py-4 rounded-xl font-inter font-semibold text-surface cursor-pointer text-sm">
          Sign in
        </button>
        <button className="w-full bg-surface border border-border hover:bg-teal-tint transition-colors duration-300 py-4 rounded-xl font-inter font-semibold cursor-pointer text-sm">
          Continue with Google
        </button>
      </div>

      <span className="font-inter text-[12px] w-full text-center block">
        New to Vault?{" "}
        <Link
          replace
          href={"/register"}
          className="hover:underline text-teal-primary hover:text-teal-hover transition-colors duration-300"
        >
          Create account
        </Link>
      </span>
    </div>
  );
}

export default page;
