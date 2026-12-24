import Image from "next/image";
import AuthHeader from "./AuthHeader";
import AuthInput from "./AuthInput";
import { ArrowLeft } from "lucide-react";
import { ForgotPasswordProps } from "@/types/type";
import { useEffect, useState } from "react";
import { tempPasswordValidator } from "../../Validators/ForgotPassword";

function TempPassword({ setCurrentStage }: ForgotPasswordProps) {
  const [showNotif, setShowNotif] = useState(false);
  const [tempPassword, setTempPassword] = useState("");
  const [error, setError] = useState(false);

  const inputs = [
    {
      label: "Temporary password",
      placeholder: "Enter temporary password",
      type: "text",
      setState: setTempPassword,
      value: tempPassword,
      errorMessage: "Incorrect or expired password. Try again or resend it.",
    },
  ];

  useEffect(() => {
    if (showNotif) {
      setTimeout(() => {
        setShowNotif(false);
      }, 2000);
    }
  }, [showNotif]);
  return (
    <form className="w-110 max-lg:w-95 max-md:w-110 max-sm:w-full animate-entry">
      <div className="max-md:flex items-center gap-2 mb-8 w-full hidden">
        <Image src={"/app-icon.svg"} width={40} height={40} alt={"app logo"} />
        <h3 className="font-gortesk font-bold text-Ink text-[22px]">Vault</h3>
      </div>
      <AuthHeader
        title="Enter temporary password"
        decription="Type the temporary password we sent you. It expires in 10 minutes."
      />

      <div className="mt-5 space-y-3">
        {inputs.map((item, index) => (
          <AuthInput error={error} key={index} {...item} />
        ))}
      </div>

      <div className="my-2 space-y-3">
        <button
          onClick={(event) => {
            event.preventDefault();
            const validator = tempPasswordValidator.safeParse({
              password: tempPassword,
            });
            console.log(validator);

            if (!validator.success) {
              setError(true);
              return;
            }
            setError(false);
            setCurrentStage("updatePassword")
          }}
          className="w-full bg-teal-primary hover:bg-teal-hover transition-colors duration-300 py-4 rounded-xl font-inter font-semibold text-surface cursor-pointer text-sm"
        >
          Verify and continue
        </button>
        <button
          onClick={() => setShowNotif(true)}
          className="w-full bg-surface hover:bg-teal-tint hover:border-teal-primary hover:text-teal-pressed border-2 border-border text-teal-primary transition-colors duration-300 py-4 rounded-xl font-inter font-semibold cursor-pointer text-sm"
        >
          Resend temporary password
        </button>
      </div>

      <p
        className={`w-full flex justify-center items-center rounded-xl transition-all duration-300 ${showNotif ? "opacity-100 scale-100 h-13" : "opacity-0 scale-95 h-0"} text-center bg-[#E5F3EA] text-success font-inter font-semibold text-xs`}
      >
        ✓ A new temporary password was sent
      </p>
      <p
        onClick={() => setCurrentStage("forgotPassword")}
        className="mt-3 hover:underline font-inter text-[13px] gap-1 cursor-pointer text-teal-primary hover:text-teal-hover transition-colors duration-300 w-full flex justify-center items-center"
      >
        <ArrowLeft size={15} />
        Previous step
      </p>
    </form>
  );
}

export default TempPassword;
