import MainSection from "@/components/MainSection";
import PageHeader from "@/components/PageHeader";
import StatCardSkeleton from "@/components/Skeletons/StatCardSkeleton";
import TableItemSkeleton from "@/components/Skeletons/TableItemSkeleton";

function Loading() {
  return (
    <>
      <PageHeader title="Overview" description="Your workspace at a glance">
        <div className="bg-border animate-pulse rounded-xl w-30 h-12 font-inter font-semibold "></div>
      </PageHeader>
      <div className="grid grid-cols-4 max-lg:grid-cols-2 mt-6 max-lg:gap-2 gap-3">
        {Array.from({ length: 4 }).map((item, index) => (
          <StatCardSkeleton key={index} />
        ))}
      </div>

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
    </>
  );
}

export default Loading;
