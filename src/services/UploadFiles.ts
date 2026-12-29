import showErrorToast from "@/components/CustomeToast/showErrorToast";
import calculateFileSize from "@/lib/calculateFileSize";
import { FileUploadFunctionType, UploadTableItemType } from "@/types/type";
import axiosInstance from "./instance";
import axios from "axios";

const handleFileUploading = async ({
  files,
  setFiles,
}: FileUploadFunctionType) => {
  if (!files) return;
  Array.from(files).forEach(async (file) => {
    const formData = new FormData();
    const id = crypto.randomUUID();
    const fileSize = calculateFileSize(file?.size);

    if (fileSize > 10) {
      showErrorToast("File size must not exceed 10 MB.");
      console.error("File > 10", fileSize);
      return;
    }
    const newFile: UploadTableItemType = {
      id: id,
      name: file?.name,
      type: file?.name.split(".").at(-1) || "Unknown",
      progress: 0,
      speed: "max",
      timeLeft: "12 s left",
    };

    setFiles((prev) => [...prev, newFile]);
    const {
      data: { fields, url },
    } = await axiosInstance.post("/api/upload/getUrl", {
      fileName: file.name,
    });

    for (const item in fields) {
      formData.append(item, fields[item]);
    }

    formData.append("file", file);

    const res = await axios.post(url, formData, {
      onUploadProgress: (progress) => {
        const currentProgress = +(
          (progress.loaded / progress.total!) *
          100
        ).toFixed(2);
        setFiles((prev) => {
          const findFile = prev.map((item) => {
            return item.id === id
              ? {
                  ...item,
                  progress: currentProgress,
                }
              : { ...item };
          });

          return findFile;
        });
        if (progress.loaded === progress.total) {
          setFiles((prev) => {
            const filteredFiles = prev.filter((item) => item.id !== id);
            return filteredFiles;
          });
        }
      },
    });
    console.log(res);
  });
};

export default handleFileUploading;
