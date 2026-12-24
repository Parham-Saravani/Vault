import AuthHeader from "@/components/Auth/AuthHeader";
import AuthInput from "@/components/Auth/AuthInput";
import { Check } from "lucide-react";
import Link from "next/link";
import { Metadata } from "next";
import Image from "next/image";

const inputs = [
  {
    label: "Full name",
    placeholder: "Alex Morgan",
    type: "text",
  },
  {
    label: "Email",
    placeholder: "you@company.com",
    type: "text",
  },
  {
    label: "Password",
    placeholder: "At least 8 characters",
    type: "text",
  },
];

export const metadata: Metadata = {
  title: "Register",
};
function page() {
  return (
    <div className="w-110 max-lg:w-95 max-md:w-110 max-sm:w-full animate-entry">
      <div className="max-md:flex items-center gap-2 mb-8 w-full hidden">
        <Image src={"/app-icon.svg"} width={40} height={40} alt={"app logo"} />
        <h3 className="font-gortesk font-bold text-Ink text-[22px]">Vault</h3>
      </div>
      <AuthHeader
        title="Create your account"
        decription="Start with 150 MB of free storage."
      />

      <div className="flex flex-col mt-4 gap-2 mb-3">
        {inputs.map((item, index) => (
          <AuthInput key={index} {...item} />
        ))}
      </div>

      <div className="flex items-center">
        <label
          htmlFor="checkbox"
          className="relative w-4.5 h-4.5 rounded-md border border-border flex justify-center items-center text-transparent cursor-pointer has-checked:text-surface has-checked:bg-teal-primary transition-colors duration-300"
        >
          <input id="checkbox" type="checkbox" hidden />
          <Check className="absolute size-3.5 transition-colors duration-300" />
        </label>
        <p className="ml-2 text-text-mute font-inter text-[12px]">
          I agree to the Terms and Privacy Policy
        </p>
      </div>

      <div className="my-3 space-y-3">
        <button className="w-full bg-teal-primary hover:bg-teal-hover transition-colors duration-300 py-4 rounded-xl font-inter font-semibold text-surface cursor-pointer text-sm">
          Create account
        </button>
        <button className="w-full bg-surface border border-border hover:bg-teal-tint transition-colors duration-300 py-4 rounded-xl font-inter font-semibold cursor-pointer text-sm">
          Continue with Google
        </button>
      </div>

      <span className="font-inter text-[12px] w-full text-center block">
        Already have an account?
        <Link
          href={"/login"}
          className="hover:underline ml-1 text-teal-primary hover:text-teal-hover transition-colors duration-300"
          replace
        >
          Sign in
        </Link>
      </span>
    </div>
  );
}

export default page;
