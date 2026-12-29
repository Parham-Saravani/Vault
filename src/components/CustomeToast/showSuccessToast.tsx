import { toast } from "sonner";
import { CheckCircle2 } from "lucide-react";

function showSuccessToast(title: string) {
  toast.custom(() => (
    <div className="flex items-center gap-3 w-fit border border-border bg-surface rounded-xl p-4 shadow-xl">
      <span className="size-9 shrink-0 rounded-lg bg-emerald-500/10 flex items-center justify-center">
        <CheckCircle2 size={19} className="text-emerald-500" />
      </span>

      <div className="flex-1 min-w-0">
        <p className="text-[13px] text-Ink font-inter font-semibold mt-1 leading-5">
          {title}
        </p>
      </div>
    </div>
  ));
}

export default showSuccessToast;
