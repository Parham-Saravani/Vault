"use client";

import Image from "next/image";
import { useState } from "react";
import AuthHeader from "./AuthHeader";
import AuthInput from "./AuthInput";
import Link from "next/link";
import loginValidator from "../../Validators/loginValidator";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordErrorMessage, setPasswordErrorMessage] = useState("");
  const [passwordError, setPasswordError] = useState(false);
  const [emailError, setEmailError] = useState(false);

  const clearData = () => {
    setEmail("");
    setPassword("");
    setEmailError(false);
    setPasswordError(false);
  };
  const inputs = [
    {
      value: email,
      error: emailError,
      errorMessage: "Please enter a valid email address.",
      setState: setEmail,
      label: "Email",
      placeholder: "you@company.com",
      type: "text",
    },
    {
      value: password,
      error: passwordError,
      errorMessage: passwordErrorMessage,
      setState: setPassword,
      label: "Password",
      placeholder: "Enter your password",
      type: "password",
    },
  ];

  return (
    <form className="w-110 max-lg:w-95 max-md:w-110 max-sm:w-full animate-entry">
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
        onClick={clearData}
        href={"/forgot-password"}
        className="mt-2 hover:underline font-inter text-[13px] gap-1 cursor-pointer text-teal-primary hover:text-teal-hover transition-colors duration-300 w-full flex justify-end"
        replace
      >
        Forgot password?
      </Link>

      <div className="my-4 space-y-3">
        <button
          onClick={(evemt) => {
            evemt.preventDefault();
            const validator = loginValidator.safeParse({ email, password });
            if (!validator.success) {
              if (validator.error.issues[0].path.includes("email")) {
                setEmailError(true);
              } else {
                setPasswordErrorMessage(validator.error.issues[0].message);

                setEmailError(false);
                setPasswordError(true);
              }
              return;
            }
            setPasswordError(false);
            setEmailError(false);
          }}
          type="submit"
          className="w-full bg-teal-primary hover:bg-teal-hover transition-colors duration-300 py-4 rounded-xl font-inter font-semibold text-surface cursor-pointer text-sm"
        >
          Sign in
        </button>
        <button
          type="button"
          className="w-full bg-surface border border-border hover:bg-teal-tint transition-colors duration-300 py-4 rounded-xl font-inter font-semibold cursor-pointer text-sm"
        >
          Continue with Google
        </button>
      </div>

      <span className="font-inter text-[12px] w-full text-center block">
        New to Vault?{" "}
        <Link
          onClick={clearData}
          replace
          href={"/register"}
          className="hover:underline text-teal-primary hover:text-teal-hover transition-colors duration-300"
        >
          Create account
        </Link>
      </span>
    </form>
  );
}

export default Login;
