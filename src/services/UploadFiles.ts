import showErrorToast from "@/components/CustomeToast/showErrorToast";
import calculateFileSize from "@/lib/calculateFileSize";
import { FileUploadFunctionType, UploadTableItemType } from "@/types/type";
import axiosInstance from "./instance";
import axios from "axios";

const formatTime = (time: number | undefined) => {
  if (!time) {
    return "calculating...";
  }

  const hours = Math.floor(time / 3600);
  const minutes = Math.floor((time % 3600) / 60);
  const seconds = time % 60;

  const pad = (value: number) => String(value).padStart(2, "0");

  if (hours > 0) {
    return `${hours}h ${minutes}m left`;
  }

  if (minutes > 0) {
    return `${minutes}m ${seconds}s left`;
  }

  return `${seconds}s left`;
};
const calculateRate = (rate: number | undefined) => {
  if (rate === undefined || !Number.isFinite(rate) || rate <= 0) {
    return "calculating...";
  }

  const megabyte = rate / (1024 * 1024);

  if (megabyte > 1000) {
    const gigabyte = rate / (1024 * 1024 * 1024);
    return `${gigabyte.toFixed(2)} GB/s`;
  }
  if (megabyte >= 1) {
    return `${megabyte.toFixed(2)} MB/s`;
  }

  const kiloByte = Math.floor(rate / 1024);

  return `${kiloByte} KB/s`;
};

const handleFileUploading = async ({
  files,
  setFiles,
}: FileUploadFunctionType) => {
  if (!files) return;
  Array.from(files).forEach(async (file) => {
    const formData = new FormData();
    const id = crypto.randomUUID();
    const fileSize = calculateFileSize(file?.size);

    // if (fileSize > 10) {
    //   showErrorToast("File size must not exceed 10 MB.");
    //   console.error("File > 10", fileSize);
    //   return;
    // }
    const newFile: UploadTableItemType = {
      id: id,
      name: file?.name,
      type: file?.name.split(".").at(-1) || "Unknown",
      progress: 0,
      speed: "calculating...",
      timeLeft: "calculating...",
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
        const timeLeft = progress.estimated
          ? Math.floor(progress.estimated)
          : undefined;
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
                  timeLeft: formatTime(timeLeft),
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
