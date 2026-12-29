import showErrorToast from "@/components/CustomeToast/showErrorToast";
import calculateFileSize from "@/lib/calculateFileSize";
import { FileUploadFunctionType, UploadTableItemType } from "@/types/type";
import axiosInstance from "./instance";
import axios from "axios";
import { size } from "zod";

const formatTime = (time: number | undefined) => {
  if (!time) {
    return "calculating...";
  }

  const hours = Math.floor(time / 3600);
  const minutes = Math.floor((time % 3600) / 60);
  const seconds = Math.floor(time % 60);

  if (hours > 0) {
    return `${hours}h ${minutes}m left`;
  }

  if (minutes > 0) {
    return `${minutes}m ${seconds}s left`;
  }

  return `${seconds}s left`;
};

const calculateRate = (rate: number | undefined) => {
  if (!rate) {
    return "calculating...";
  }
  const rateFloor = Math.floor(rate);
  const kb = rateFloor / 1024;
  const mb = rateFloor / (1024 * 1024);
  const gb = rateFloor / (1024 * 1024 * 1024);

  if (mb >= 1000) {
    return `${gb.toFixed(2)} GB/s`;
  }

  if (mb >= 1) {
    return `${mb.toFixed(2)} MB/s`;
  }

  return `${kb.toFixed(2)} KB/s`;
};

const handleFileUploading = async ({
  files,
  setFiles,
}: FileUploadFunctionType) => {
  if (!files) return;
  const filesCount = files.length;
  Array.from(files).forEach(async (file) => {
    try {
      const controller = new AbortController();
      const formData = new FormData();
      const id = crypto.randomUUID();
      const fileSize = calculateFileSize(file?.size);
      const fileType = file?.name.split(".").at(-1) || "Unknown";

      if (fileSize > 10) {
        showErrorToast("File size must not exceed 10 MB.");
        console.error("File > 10", fileSize);
        return;
      }
      const newFile: UploadTableItemType = {
        controller: controller,
        id: id,
        name: file?.name,
        type: fileType,
        progress: 0,
        speed: "max",
        timeLeft: "12 s left",
      };

      setFiles((prev) => [...prev, newFile]);
      const {
        data: { fields, url },
      } = await axiosInstance.post("/api/upload/getUrl", {
        controller: controller.signal,
        fileName: file.name,
      });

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
          if (progress.loaded === progress.total) {
            setFiles((prev) => {
              const filteredFiles = prev.filter((item) => item.id !== id);
              return filteredFiles;
            });
          }
        },
      });
      console.log(res.status);
      if (res.status === 204) {
        const res = await axiosInstance.post("/api/upload/file", {
          name: file.name,
          type: fileType,
          size: fileSize,
          filesCount,
        });
        console.log(res);
      }
    } catch (error) {}
  });
};

export default handleFileUploading;
