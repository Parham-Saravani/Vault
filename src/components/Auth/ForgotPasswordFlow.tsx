"use client";

import { stage } from "@/types/type";
import { useEffect, useState } from "react";
import ForgotPassword from "./ForgotPassword";
import TempPassword from "./TempPassword";
import UpdatePassword from "./UpdatePassword";

function ForgotPasswordFlow() {
  const [currentStage, setCurrentStage] = useState<stage>("forgotPassword");

  useEffect(() => {
    if (currentStage === "tempPassword") {
      document.title = "Verify Temporary Password | Vault";
    } else if (currentStage === "updatePassword") {
      document.title = "Reset Password | Vault";
    } else {
      document.title = "Forgot Password | Vault";
    }
  }, [currentStage]);
  return currentStage === "forgotPassword" ? (
    <ForgotPassword setCurrentStage={setCurrentStage} />
  ) : currentStage === "tempPassword" ? (
    <TempPassword setCurrentStage={setCurrentStage} />
  ) : (
    <UpdatePassword setCurrentStage={setCurrentStage} />
  );
}

export default ForgotPasswordFlow;
