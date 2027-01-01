import handleFileUploading from "@/services/UploadFiles";
import { UploadTableItemType } from "@/types/type";
import { UploadCloud } from "lucide-react";
import { Dispatch, SetStateAction, useState } from "react";
import { motion } from "motion/react";
function Upload({
  setFiles,
}: {
  setFiles: Dispatch<SetStateAction<UploadTableItemType[]>>;
}) {
  const [isDragged, setIsDragged] = useState(false);
  return (
    <motion.div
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
      onDragEnter={() => setIsDragged(true)}
      onDragOver={(event) => event.preventDefault()}
      onDragLeave={() => setIsDragged(false)}
      onDrop={(event) => {
        event.preventDefault();
        handleFileUploading({ files: event.dataTransfer.files, setFiles });
      }}
      className={`z-10font-inter mt-6 space-y-3 flex justify-center items-center flex-col w-full h-75 max-sm:h-65 bg-[#EDF6F3] rounded-xl px-6 border-2 border-dashed ${isDragged ? "border-teal-primary bg-teal-tint" : "border-teal-primary/50"} transition-all duration-300`}
    >
      <UploadCloud className="bg-Ink text-brass-accent rounded-xl px-3 py-3 max-sm:py-2 max-sm:px-2 w-15 h-15 max-sm:size-10 size-15" />
      <h3 className="font-gortesk font-bold text-lg max-sm:text-[16px]">
        Drag and drop files here
      </h3>
      <p className="text-[13px] text-text-mute font-normal max-sm:text-[12px]">
        or choose them from your device
      </p>
      <motion.label
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
        transition={{ duration: 0.3 }}
        htmlFor="upload-input"
        className="bg-teal-primary text-surface transition-colors duration-300 hover:bg-teal-hover cursor-pointer rounded-xl w-40 max-sm:w-35 max-sm:py-2 py-3 text-[15px] font-semibold text-center font-inter"
      >
        <input
          onChange={(event) =>
            handleFileUploading({
              files: event?.target.files,
              setFiles,
            })
          }
          id="upload-input"
          type="file"
          hidden
          multiple={true}
        />
        Browse Files
      </motion.label>
      <p className="text-text-mute text-xs max-sm:text-[10.5px]">
        Up to 10 MB per file - PDF, DOCX, FIG, JPG, PNG,...
      </p>
    </motion.div>
  );
}

export default Upload;
