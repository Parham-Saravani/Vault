import showErrorToast from "@/components/CustomeToast/showErrorToast";
import calculateFileSize from "@/lib/bytesToMegabytes";
import { FileUploadFunctionType, UploadTableItemType } from "@/types/type";
import axiosInstance from "./instance";
import axios from "axios";
import calculateRate from "@/lib/calculateRate";
import formatTime from "@/lib/formatTime";
import { q } from "motion/react-client";

const handleFileUploading = async ({
  files,
  setFiles,
}: FileUploadFunctionType) => {
  if (!files) return;

  Array.from(files).forEach(async (file) => {
    try {
      const controller = new AbortController();
      const formData = new FormData();
      const id = crypto.randomUUID();
      const fileType = file?.name.split(".").at(-1) || "Unknown";

      if (calculateFileSize(file?.size) > 10) {
        showErrorToast("File size must not exceed 10 MB.");
        return;
      }
      const newFile: UploadTableItemType = {
        controller: controller,
        id: id,
        name: file?.name,
        type: fileType,
        progress: 0,
        speed: "calculating...",
        timeLeft: "calculating...",
        uploadStatus: "upload",
      };

      setFiles((prev) => [...prev, newFile]);

      const {
        data: { fields, url, message },
      } = await axiosInstance.post("/api/upload/getUrl", {
        controller: controller.signal,
        fileName: file.name,
      });
      if (message === "STORAGE_LIMIT_EXCEED") {
        showErrorToast("You've reached your storage limit");
        return;
      }
      for (const item in fields) {
        formData.append(item, fields[item]);
      }
      formData.append("file", file);

      const res = await axios.post(url, formData, {
        signal: controller.signal,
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
                    speed: calculateRate(progress.rate),
                    timeLeft: formatTime(progress.estimated),
                  }
                : { ...item };
            });

            return findFile;
          });
        },
      });
      console.log(res.status);
      if (res.status === 204) {
        const creatingFileRes = await axiosInstance.post("/api/upload/file", {
          name: file.name,
          type: fileType,
          size: file.size,
        });
        console.log(creatingFileRes);

        if (creatingFileRes.status === 201) {
          setFiles((prev) => {
            const filterItmes = prev.map((item) => {
              return item.id === id
                ? {
                    ...item,
                    uploadStatus: "complete",
                    speed: "Completed",
                    timeLeft: "—",
                  }
                : item;
            });
            console.log(filterItmes);

            return filterItmes;
          });
        }
      }
    } catch {}
  });
};

export default handleFileUploading;
