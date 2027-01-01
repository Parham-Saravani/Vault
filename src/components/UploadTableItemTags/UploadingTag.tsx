import { CloudUpload } from "lucide-react";

function UploadingTag() {
  return (
    <span className="font-medium rounded-lg px-1.5 py-1 h-fit flex justify-center items-center gap-1 text-[10px] text-teal-primary bg-teal-tint">
      <CloudUpload className="size-4" />
      <p>Uploading</p>
    </span>
  );
}

export default UploadingTag;
