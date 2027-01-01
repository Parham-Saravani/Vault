import { takeLatestFilesQuery } from "@/lib/query";
import { cookies } from "next/headers";
import MainSection from "../MainSection";
import FilesTableItem from "../TableItems/FilesTableItem";
import { FilesTableItemProps } from "@/types/type";
import EmptyRecentFiles from "../EmptyState/EmptyRecentFiles";
import { connection } from "next/server";

async function HomePageMainContent() {
  await connection();
  const cookie = await cookies();
  const token = cookie.get("auth-token");
  if (!token) {
    throw new Error("Token Not-found");
  }
  const latestFiles = await takeLatestFilesQuery(token.value);
  return (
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
  );
}

export default HomePageMainContent;
