"use client";

import Image from "next/image";
import AuthHeader from "./AuthHeader";
import AuthInput from "./AuthInput";
import { Check, TriangleExclamationPoint } from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";
import signupValidator from "../../Validators/signupValidator";
import axiosInstance from "@/services/instance";
import { useRouter } from "next/navigation";
import useUserData from "@/stores/useUserData";

const errors = {
  EMAIL_USED: "An account with this email already exists.",
};

function SignUp() {
  const router = useRouter();
  const setUserData = useUserData((state) => state.setUserData);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullNameError, setFullNameError] = useState(false);
  const [emailError, setEmailError] = useState(false);
  const [passwordError, setPasswordError] = useState(false);
  const [isCheckboxChecked, setIsCheckboxChecked] = useState(false);
  const [showCheckboxError, setShowCheckboxError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const inputs = [
    {
      value: fullName,
      setState: setFullName,
      errorMessage: "Please enter your full name.",
      error: fullNameError,
      label: "Full name",
      placeholder: "Alex Morgan",
      type: "text",
    },
    {
      value: email,
      setState: setEmail,
      errorMessage: "Please enter a valid email address.",
      error: emailError,
      label: "Email",
      placeholder: "you@company.com",
      type: "text",
    },
    {
      value: password,
      setState: setPassword,
      errorMessage: "Password must be at least 8 characters",
      error: passwordError,
      label: "Password",
      placeholder: "At least 8 characters",
      type: "password",
    },
  ];
  const clearErrors = () => {
    setShowCheckboxError(false);
    setFullNameError(false);
    setEmailError(false);
    setPasswordError(false);
  };

  const signUpHandler = async (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    const validator = signupValidator.safeParse({
      fullName,
      email,
      password,
      acceptTerms: isCheckboxChecked,
    });
    if (!validator.success) {
      if (validator.error.issues[0].path.includes("fullName")) {
        setFullNameError(true);
      } else if (validator.error.issues[0].path.includes("email")) {
        setFullNameError(false);
        setEmailError(true);
      } else if (validator.error.issues[0].path.includes("password")) {
        setFullNameError(false);
        setEmailError(false);
        setPasswordError(true);
      } else {
        setFullNameError(false);
        setEmailError(false);
        setPasswordError(false);
        setShowCheckboxError(true);
      }
      return;
    }
    const res = axiosInstance.post("/api/auth/register", {
      fullName,
      email,
      password,
      acceptTerms: isCheckboxChecked,
    });

    const status = await res;    
    if (status.data.message === "EMAIL_USED") {
      setErrorMessage(errors["EMAIL_USED"]);
    } else if (status.data.message === "ACCOUNT_CREATED") {      
      router.replace("/");
      setUserData(status.data.userData);
      setErrorMessage("");
    }
    clearErrors();
  };

  return (
    <form className="w-110 max-lg:w-95 max-md:w-110 max-sm:w-full animate-entry">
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
          <input
            onChange={(event) => setIsCheckboxChecked(event.target.checked)}
            checked={isCheckboxChecked}
            id="checkbox"
            type="checkbox"
            hidden
          />
          <Check className="absolute size-3.5 transition-colors duration-300" />
        </label>
        <p className="ml-2 text-text-mute font-inter text-[12px]">
          I agree to the Terms and Privacy Policy
        </p>
      </div>
      <span
        className={`flex items-center font-inter text-xs text-error transition-all duration-300 ${showCheckboxError ? "opacity-100 h-8" : "opacity-0 h-0"}`}
      >
        <TriangleExclamationPoint size={15} />
        <p className="ml-1 mt-px">
          Please agree to the Terms and Privacy Policy to continue.
        </p>
      </span>

      <p
        className={`mt-3 w-full flex justify-center items-center rounded-xl transition-all duration-300 ${errorMessage ? "opacity-100 scale-100 h-13" : "opacity-0 scale-95 h-0"} text-center bg-red-600/10 text-error font-inter font-semibold text-xs`}
      >
        {errorMessage}
      </p>

      <div className="my-3 space-y-3">
        <button
          onClick={(event) => signUpHandler(event)}
          type="submit"
          className="w-full bg-teal-primary hover:bg-teal-hover transition-colors duration-300 py-4 rounded-xl font-inter font-semibold text-surface cursor-pointer text-sm"
        >
          Create account
        </button>
        <button
          type="button"
          className="w-full bg-surface border border-border hover:bg-teal-tint transition-colors duration-300 py-4 rounded-xl font-inter font-semibold cursor-pointer text-sm"
        >
          Continue with Google
        </button>
      </div>

      <span className="font-inter text-[12px] w-full text-center block">
        Already have an account?
        <Link
          onClick={() => {
            clearErrors();
            setEmail("");
            setPassword("");
            setFullName("");
            setIsCheckboxChecked(false);
          }}
          href={"/login"}
          className="hover:underline ml-1 text-teal-primary hover:text-teal-hover transition-colors duration-300"
          replace
        >
          Sign in
        </Link>
      </span>
    </form>
  );
}

export default SignUp;
