import { toast } from "sonner";
import { AlertCircle, X } from "lucide-react";

function showErrorToast(title: string) {
  toast.custom((_) => (
    <div className="flex items-center gap-3 w-fit border border-border bg-surface rounded-xl p-4 shadow-xl">
      <span className="size-9 shrink-0 rounded-lg bg-red-500/10 flex items-center justify-center">
        <AlertCircle size={19} className="text-red-400" />
      </span>

      <div className="flex-1 min-w-0">
        <p className="text-[13px] text-Ink font-inter font-semibold mt-1 leading-5">{title}</p>
      </div>
    </div>
  ));
}

export default showErrorToast;
