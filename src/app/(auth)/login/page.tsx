import Login from "@/components/Auth/Login";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login",
};

function page() {
  return <Login />;
}

export default page;
