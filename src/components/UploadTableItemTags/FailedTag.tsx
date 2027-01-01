import { TriangleExclamationPoint } from "lucide-react";

function FailedTag() {
  return (
    <span className="font-medium rounded-lg px-1.5 py-1 h-fit flex justify-center items-center gap-1 text-[10px] text-error bg-[#FBEAE8]">
      <TriangleExclamationPoint className="size-4" />
      <p>Failed</p>
    </span>
  );
}

export default FailedTag;
