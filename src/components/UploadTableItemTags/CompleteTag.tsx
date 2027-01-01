import { Check } from "lucide-react";

function CompleteTag() {
  return (
    <span className="font-medium rounded-lg text-[10px] px-1.5 py-1 h-fit flex justify-center items-center gap-0.5 text-success bg-[#E5F3EA]">
      <Check className="size-3.5"/>
      <p>Completed</p>
    </span>
  );
}

export default CompleteTag;
