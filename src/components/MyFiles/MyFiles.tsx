"use client";
import { useEffect, useState } from "react";
import MainSection from "../MainSection";
import UploadTableItem from "../TableItems/UploadTableItem";
import { UploadTableItemType } from "@/types/type";
import Upload from "@/components/Upload";
import PageHeader from "../PageHeader";
import EmptyUploadQueue from "../EmptyState/EmptyUploadQueue";

function MyFiles() {
  const [files, setFiles] = useState<UploadTableItemType[]>([
    {
      id: "213131",
      type: "string",
      name: "string",
      progress: 21,
      speed: "string",
      timeLeft: "string",
    },
  ]);

 
  return (
    <>
      <PageHeader
        title="Upload Files"
        description="Add files to your secure workspace. Uploads continue while you browse."
      ></PageHeader>
      <Upload setFiles={setFiles} />
      <MainSection title="Upload queue">
        <div>
          {files.length ? (
            <table className="w-full table-fixed font-inter ">
              <colgroup>
                <col className="w-[25%]" />
                <col className="w-[25%]" />
                <col className="w-[16.66%] max-sm:hidden" />
                <col className="w-[16.66%] max-md:hidden" />
                <col className="w-[16.66%]" />
              </colgroup>
              <thead>
                <tr>
                  <th className="text-text-mute text-start text-[14px] pl-4 pb-2">
                    File
                  </th>
                  <th className="text-text-mute text-start text-[14px] pb-2">
                    Progress
                  </th>
                  <th className="text-text-mute text-start text-[14px] pb-2 max-sm:hidden">
                    Speed
                  </th>
                  <th className="text-text-mute text-start text-[14px] pb-2 max-md:hidden">
                    Times left
                  </th>
                  <th className="text-text-mute text-start text-[14px] pb-2">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="w-full">
                {files.map((item: UploadTableItemType) => (
                  <UploadTableItem key={item.id} {...item} />
                ))}
              </tbody>
            </table>
          ) : (
            <EmptyUploadQueue />
          )}
        </div>
      </MainSection>
    </>
  );
}

export default MyFiles;
