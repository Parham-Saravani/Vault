import { UploadTableItemComopnentProps } from "@/types/type";
import { fileColors } from "@/lib/constants";
import { Pause, X } from "lucide-react";
import { motion } from "motion/react";
import showSuccessToast from "../CustomeToast/showSuccessToast";

function UploadTableItem({
  removeFile,
  type,
  name,
  progress,
  controller,
  id,
  speed,
  uploadStatus,
  timeLeft,
}: UploadTableItemComopnentProps) {
  const color = fileColors[type];

  return (
    <motion.tr
      initial={{
        opacity: 0,
        y: 12,
        filter: "blur(4px)",
      }}
      animate={{
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
      }}
      exit={{
        opacity: 0,
        x: 24,
        filter: "blur(4px)",
        transition: {
          duration: 0.2,
          ease: "easeIn",
        },
      }}
      transition={{
        duration: 0.35,
        ease: "easeOut",
      }}
      className="border-t rounded-xl border-border"
    >
      <td>
        <div className="flex items-center pl-4 gap-4 py-3">
          <div className="min-w-10">
            <span
              className="text-surface text-[7.5px] rounded-xl min-w-9 min-h-9 max-sm:min-w-8 max-sm:min-h-8 flex justify-center items-center"
              style={{ backgroundColor: color || "#64748B" }}
            >
              {type.toLocaleUpperCase()}
            </span>
          </div>
          <p className="font-semibold text-[14px] max-2xl:text-sm max-sm:text-xs truncate pr-6 max-2xl:w-35 max-xl:w-20 max-md:w-25 max-sm:w-32">
            {name}
          </p>
        </div>
      </td>
      <td className="text-text-mute font-medium max-md:text-sm max-w-0 pr-13">
        <div className="flex items-center gap-2">
          <div className="w-[70%] bg-border h-1.5 rounded-xl">
            <div
              className={`bg-teal-primary h-full rounded-xl`}
              style={{ width: progress + "%" }}
            ></div>
          </div>
          <p className="text-sm">{progress + "%"}</p>
        </div>
      </td>
      <td className="text-text-mute font-medium text-sm max-sm:hidden">
        {speed}
      </td>
      <td className="text-text-mute text-sm font-medium max-md:hidden">
        {timeLeft}
      </td>
      <td className="text-text-mute text-sm font-medium">
        <div className="flex gap-2">
          <span>{uploadStatus}</span>
          <div className="flex gap-1.5">
            <motion.button
              whileTap={{ scale: 0.9 }}
              className="rounded-lg bg-surface border border-border p-1.25 cursor-pointer hover:bg-teal-tint transition-colors duration-300"
            >
              <Pause className="size-5 max-sm:size-4" />
            </motion.button>
            <motion.button
              onClick={() => {
                controller.abort();
                showSuccessToast("Upload canceled successfully.");
                removeFile(id);
              }}
              whileTap={{ scale: 0.9 }}
              className="rounded-lg bg-surface border border-border p-1.25 cursor-pointer hover:bg-teal-tint transition-colors duration-300"
            >
              <X className="size-5 max-sm:size-4" />
            </motion.button>
          </div>
        </div>
      </td>
    </motion.tr>
  );
}

export default UploadTableItem;
