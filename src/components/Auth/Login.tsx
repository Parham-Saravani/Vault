"use client";

import Image from "next/image";
import { useState } from "react";
import AuthHeader from "./AuthHeader";
import AuthInput from "./AuthInput";
import Link from "next/link";
import loginValidator from "../../Validators/loginValidator";
import axiosInstance from "@/services/instance";
import axios from "axios";
import { useRouter } from "next/navigation";

const errors: Record<string, string> = {
  USER_NOT_FOUND: "Account not found.",
  EMAIL_PASSWORD_INCORRECT: "Incorrect email or password.",
};

function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordErrorMessage, setPasswordErrorMessage] = useState("");
  const [passwordError, setPasswordError] = useState(false);
  const [emailError, setEmailError] = useState(false);
  const [emailErrorMessage, setEmailErrorMessage] = useState("");

  const loginHandler = async () => {
    const validator = loginValidator.safeParse({ email, password });
    if (!validator.success) {
      if (validator.error.issues[0].path.includes("email")) {
        setEmailError(true);
        setEmailErrorMessage(validator.error.issues[0].message);
      } else {
        setPasswordErrorMessage(validator.error.issues[0].message);
        setEmailError(false);
        setPasswordError(true);
      }
      return;
    }
    setPasswordError(false);
    setEmailError(false);
    try {
      const res = await axiosInstance.post("/api/auth/login", {
        email,
        password,
      });
      if (res.data.message === "LOGIN_SUCCESS") {
        router.replace("/");
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        if (error.response?.status === 404) {
          const errorMessage = error.response.data.message;
          if (errorMessage) {
            setPasswordErrorMessage(errors[errorMessage]);
          }
          setEmailErrorMessage("");
          setPasswordError(true);
          setEmailError(true);
        }
      }
    }
  };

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
      errorMessage: emailErrorMessage,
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
    <form
      action={loginHandler}
      className="w-110 max-lg:w-95 max-md:w-110 max-sm:w-full animate-entry"
    >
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

      <div className="w-full flex justify-end">
        <Link
          onClick={clearData}
          href={"/forgot-password"}
          className="mt-2 hover:underline font-inter text-[13px] gap-1 cursor-pointer text-teal-primary hover:text-teal-hover transition-colors duration-300"
          replace
        >
          Forgot password?
        </Link>
      </div>

      <div className="my-4 space-y-3">
        <button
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
