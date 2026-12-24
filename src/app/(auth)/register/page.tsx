import { Metadata } from "next";
import SignUp from "@/components/Auth/SignUp";

export const metadata: Metadata = {
  title: "Register",
};
function page() {
  return <SignUp />;
}

export default page;
