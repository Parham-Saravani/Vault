import UploadPage from "@/components/Upload/UploadPage";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Upload",
};

function page() {
  return <UploadPage />;
}

export default page;
