import ForgotPasswordFlow from "@/components/Auth/ForgotPasswordFlow";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Forgot Password ",
};

function Page() {
  return <ForgotPasswordFlow />;
}

export default Page;
