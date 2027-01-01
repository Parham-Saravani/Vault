import React from "react";
import MainSection from "../MainSection";
import TableItemSkeleton from "./TableItemSkeleton";

function PageMainContentSkeleton() {
  return (
    <MainSection title="Recent activity">
      <div>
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
            {Array.from({ length: 5 }).map((_, index) => (
              <TableItemSkeleton key={index} />
            ))}
          </tbody>
        </table>
      </div>
    </MainSection>
  );
}

export default PageMainContentSkeleton;
