import Image from "next/image";
import AuthHeader from "./AuthHeader";
import AuthInput from "./AuthInput";
import { ForgotPasswordProps } from "@/types/type";
import { useState } from "react";
import { updatePasswordValidator } from "@/Validators/ForgotPassword";

function UpdatePassword({ setCurrentStage }: ForgotPasswordProps) {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordError, setPasswordError] = useState(false);
  const [confirmPasswordError, setConfirmPasswordError] = useState(false);
  const [passwordErrorMessage, setPasswordErrorMessage] = useState("");

  const inputs = [
    {
      error: passwordError,
      errorMessage: passwordErrorMessage,
      value: password,
      setState: setPassword,
      label: "New password",
      placeholder: "Enter new password",
      type: "text",
    },
    {
      error: confirmPasswordError,
      errorMessage: "Passwords do not match",
      value: confirmPassword,
      setState: setConfirmPassword,
      label: "Confirm password",
      placeholder: "Repeat new password",
      type: "text",
    },
  ];

  return (
    <form className="w-110 max-lg:w-95 max-md:w-110 max-sm:w-full animate-entry">
      <div className="max-md:flex items-center gap-2 mb-8 w-full hidden">
        <Image src={"/app-icon.svg"} width={40} height={40} alt={"app logo"} />
        <h3 className="font-gortesk font-bold text-Ink text-[22px]">Vault</h3>
      </div>
      <AuthHeader
        title="Set a new password"
        decription="Use at least 8 characters."
      />

      <div className="flex flex-col mt-5 gap-2">
        {inputs.map((item, index) => (
          <AuthInput key={index} {...item} />
        ))}
      </div>

      <div className="my-2 space-y-3">
        <button
          onClick={(event) => {
            event.preventDefault();
            const validator = updatePasswordValidator.safeParse({
              password,
              confirmPassword,
            });
            if (!validator.success) {
              if (
                validator.error.issues[0].message ===
                "Password must be at least 8 characters"
              ) {
                setPasswordErrorMessage(validator.error.issues[0].message);
                setPasswordError(true);
              } else {
                setPasswordErrorMessage("");
                setConfirmPasswordError(true);
              }
              console.log(validator.error.issues);
              return;
            }
            setPasswordError(false);
            setConfirmPasswordError(false);
          }}
          className="w-full bg-teal-primary hover:bg-teal-hover transition-colors duration-300 py-4 rounded-xl font-inter font-semibold text-surface cursor-pointer text-sm"
        >
          Update password
        </button>
      </div>
    </form>
  );
}

export default UpdatePassword;
