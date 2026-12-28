"use client";
import { useEffect, useState } from "react";
import MainSection from "../MainSection";
import UploadTableItem from "../TableItems/UploadTableItem";
import { UploadTableItemType } from "@/types/type";
import Upload from "@/components/Upload";
import PageHeader from "../PageHeader";
import { Files } from "lucide-react";
import EmptyUploadQueue from "../EmptyState/EmptyUploadQueue";

function MyFiles() {
  const [files, setFiles] = useState<UploadTableItemType[]>([]);

  useEffect(() => {
    console.log(files);
  }, [files]);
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
                <col className="w-[16.66%]" />
                <col className="w-[16.66%]" />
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
                  <th className="text-text-mute text-start text-[14px] pb-2">
                    Times left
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
