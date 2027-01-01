import PageHeader from "@/components/PageHeader";
import StatCard from "@/components/StatCard";
import Link from "next/link";
import { Metadata } from "next";
import MainSection from "@/components/MainSection";
import FilesTableItem from "@/components/TableItems/FilesTableItem";
import { cookies } from "next/headers";
import { takeLatestFilesQuery, userStorageDataQuery } from "@/lib/query";
import { connection } from "next/server";
import { FilesTableItemProps } from "@/types/type";
import EmptyRecentFiles from "@/components/EmptyState/EmptyRecentFiles";
import calculateSize from "@/lib/calculateFileSize";

export const metadata: Metadata = {
  title: "Home",
};


function Button() {
  return (
    <Link
      className="text-surface active:scale-95 transition-all duration-300 bg-teal-primary font-inter font-semibold max-md:text-sm px-4.5 py-2.75 rounded-xl hover:bg-teal-hover"
      href={"/upload"}
    >
      Uplaod file
    </Link>
  );
}

export default async function Home() {
  await connection();

  const cookie = await cookies();
  const token = cookie.get("auth-token")?.value;

  if (!token) {
    throw new Error("Token not found");
  }
  const userStorageData = await userStorageDataQuery(token);
  console.log(userStorageData);
  
  const latestFiles = await takeLatestFilesQuery(token);
  console.log(latestFiles);
  
  const totalStorageUsed = calculateSize(userStorageData.storageData.storage_used);
  const mainPageStats = [
    {
      title: "Storage used",
      description: `of ${userStorageData.storageData.total_storage} MB`,
      value: totalStorageUsed,
    },
    {
      title: "Total files",
      description: `+${userStorageData.storageData.files_count} this week`,
      value: userStorageData.storageData.files_count,
    },
    {
      title: "Shared items",
      description: "with 0 people",
      value: userStorageData.storageData.shared_files,
    },
    {
      title: "Uploads today",
      description: `+${userStorageData.filesUploadedToday} files uploaded today`,
      value: userStorageData.filesUploadedToday,
    },
  ];

  return (
    <>
      <PageHeader title="Overview" description="Your workspace at a glance">
        <Button />
      </PageHeader>

      <div className="grid grid-cols-4 max-lg:grid-cols-2 mt-6 max-lg:gap-2 gap-3">
        {mainPageStats.map((item, index) => (
          <StatCard key={index} {...item} />
        ))}
      </div>

      <MainSection title="Recent activity">
        <div>
          {latestFiles.length ? (
            <table className="w-full table-fixed font-inter ">
              <colgroup>
                <col className="w-[55%]" />
                <col className="w-[20%]" />
                <col className="w-[15%]" />
                <col className="w-[10%]" />
              </colgroup>
              <thead>
                <tr>
                  <th className="text-text-mute text-start text-[14px] pl-4 pb-2">
                    Name
                  </th>
                  <th className="text-text-mute text-start text-[14px] pb-2">
                    Owner
                  </th>
                  <th className="text-text-mute text-start text-[14px] pb-2 max-sm:hidden">
                    Modified
                  </th>
                  <th className="text-text-mute text-start text-[14px] pb-2">
                    Size
                  </th>
                </tr>
              </thead>

              <tbody className="w-full">
                {latestFiles.map((item: FilesTableItemProps) => (
                  <FilesTableItem key={item.id} {...item} />
                ))}
              </tbody>
            </table>
          ) : (
            <EmptyRecentFiles />
          )}
        </div>
      </MainSection>
    </>
  );
}
