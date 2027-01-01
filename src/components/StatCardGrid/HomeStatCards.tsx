import { userStorageDataQuery } from "@/lib/query";
import StatCard from "../StatCard";
import calculateSize from "@/lib/calculateFileSize";
import { connection } from "next/server";
import { cookies } from "next/headers";

async function HomeStatCards() {
  await connection();
  const cookie = await cookies();
  const token = cookie.get("auth-token")?.value;

  if (!token) {
    throw new Error("Token Not-found");
  }

  const userStorageData = await userStorageDataQuery(token);
  console.log(userStorageData);
  
  const totalStorageUsed = calculateSize(
    userStorageData.storageData.storage_used,
  );
  const totalStorage = calculateSize(
    userStorageData.storageData.total_storage,
    false,
  );
  const mainPageStats = [
    {
      title: "Storage used",
      description: `of ${totalStorage}`,
      value: totalStorageUsed,
    },
    {
      title: "Total files",
      description: +userStorageData.storageData.files_count ? `+${userStorageData.storageData.files_count} this week` : "No files added this week",
      value: userStorageData.storageData.files_count,
    },
    {
      title: "Shared items",
      description: "with 0 people",
      value: userStorageData.storageData.shared_files,
    },
    {
      title: "Uploads today",
      description: +userStorageData.filesUploadedToday ? "You've been uploading today" : "No uploads today",
      value: userStorageData.filesUploadedToday,
    },
  ];
  return (
    <div className="grid grid-cols-4 max-lg:grid-cols-2 mt-6 max-lg:gap-2 gap-3">
      {mainPageStats.map((item, index) => (
        <StatCard key={index} {...item} />
      ))}
    </div>
  );
}

export default HomeStatCards;
