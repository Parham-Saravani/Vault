import axiosInstance from "@/services/instance";
import { UploadTableItemType } from "@/types/type";
import { UploadCloud } from "lucide-react";
import { Dispatch, SetStateAction } from "react";

function Upload({
  setFiles,
}: {
  setFiles: Dispatch<SetStateAction<UploadTableItemType[]>>;
}) {
  const formData = new FormData();

  return (
    <div className="font-inter mt-6 space-y-3 flex justify-center items-center flex-col w-full h-75 max-sm:h-65 bg-[#EDF6F3] rounded-xl px-6 border-2 border-dashed border-teal-primary">
      <UploadCloud className="bg-Ink text-brass-accent rounded-xl px-3 py-3 max-sm:py-2 max-sm:px-2 w-15 h-15 max-sm:size-10 size-15" />
      <h3 className="font-gortesk font-bold text-lg max-sm:text-[16px]">
        Drag and drop files here
      </h3>
      <p className="text-[13px] text-text-mute font-normal max-sm:text-[12px]">
        or choose them from your device
      </p>
      <label
        htmlFor="upload-input"
        className="bg-teal-primary text-surface transition-colors duration-300 hover:bg-teal-hover cursor-pointer rounded-xl w-40 max-sm:w-35 max-sm:py-2 py-3 text-center font-inter"
      >
        <input
          onChange={async (event) => {
            const file = event.target.files?.[0];
            const id = crypto.randomUUID();
            const newFile: UploadTableItemType = {
              id: id,
              name: file?.name || "Uknown",
              type: file?.name.split(".").at(-1) || "Unknown",
              progress: 0,
              speed: "max",
              timeLeft: "12 s left",
            };
            setFiles((prev) => [...prev, newFile]);
            if (!file) return;
            const {
              data: { fields, url },
            } = await axiosInstance.post("/api/upload/getUrl", {
              fileName: file.name,
            });

            for (const item in fields) {
              formData.append(item, fields[item]);
            }

            formData.append("file", file);

            const xhr = new XMLHttpRequest();

            xhr.open("POST", url);

            xhr.upload.addEventListener("progress", (event) => {
              const currentProgress = +(
                (event.loaded / event.total) *
                100
              ).toFixed(2);
              setFiles((prev) => {
                const findFile = prev.map((item) => {
                  return item.id === id
                    ? { ...item, progress: currentProgress }
                    : { ...item };
                });

                return findFile;
              });
            });
            xhr.upload.addEventListener("loadend", () => {
              setFiles((prev) => {
                const filteredData = prev.filter((item) => item.id !== id);
                return filteredData;
              });
            });

            xhr.send(formData);
          }}
          id="upload-input"
          type="file"
          hidden
        />
        Browse Files
      </label>
      <p className="text-text-mute text-xs max-sm:text-[10.5px]">
        Up to 10 MB per file - PDF, DOCX, FIG, JPG, PNG,...
      </p>
    </div>
  );
}

export default Upload;
