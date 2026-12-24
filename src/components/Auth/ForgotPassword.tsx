import AuthHeader from "./AuthHeader";
import Image from "next/image";
import AuthInput from "./AuthInput";
import { ForgotPasswordProps } from "@/types/type";
import Link from "next/link";
import { useEffect, useState } from "react";
import { forgotPasswordValidator } from "../../Validators/ForgotPassword";

function ForgotPassword({ setCurrentStage }: ForgotPasswordProps) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState(false);

  const inputs = [
    {
      value: email,
      setState: setEmail,
      label: "Email",
      placeholder: "you@company.com",
      type: "text",
      errorMessage: "Enter a valid email address, like you@company.com.",
    },
  ];

  return (
    <form className="w-110 max-lg:w-95 max-md:w-110 max-sm:w-full animate-entry">
      <div className="max-md:flex items-center gap-2 mb-8 w-full hidden">
        <Image src={"/app-icon.svg"} width={40} height={40} alt={"app logo"} />
        <h3 className="font-gortesk font-bold text-Ink text-[22px]">Vault</h3>
      </div>
      <AuthHeader
        title="Forgot your password?"
        decription="Enter your email and we will send a reset link."
      />

      <div className="flex flex-col mt-5 gap-2">
        {inputs.map((item, index) => (
          <AuthInput error={error} key={index} {...item} />
        ))}
      </div>

      <div className="my-2 space-y-3">
        <button
          onClick={(event) => {
            event.preventDefault();
            const validator = forgotPasswordValidator.safeParse({ email });
            if (!validator.success) {
              setError(true);
              return;
            }
            setError(false);
            setCurrentStage("tempPassword");
          }}
          className="w-full bg-teal-primary hover:bg-teal-hover transition-colors duration-300 py-4 rounded-xl font-inter font-semibold text-surface cursor-pointer text-sm"
        >
          Send temporary password
        </button>

        <Link
          replace
          href={"/login"}
          onClick={() => {
            setError(false);
            setEmail("");
            setCurrentStage("forgotPassword");
          }}
          className="mt-2 hover:underline font-inter text-[13px] gap-1 cursor-pointer text-teal-primary hover:text-teal-hover transition-colors duration-300 w-full flex justify-center items-center"
        >
          Back to sign in
        </Link>
      </div>
    </form>
  );
}

export default ForgotPassword;
