import PageHeader from "@/components/PageHeader";
import StatCard from "@/components/StatCard";
import Link from "next/link";
import { Metadata } from "next";
import MainSection from "@/components/MainSection";
import FilesTableItem from "@/components/TableItems/FilesTableItem";
import { data, mainPageStats } from "@/tempData";

export const metadata: Metadata = {
  title: "Home",
};

function Button() {
  return (
    <Link
      className="text-surface active:scale-95 transition-all duration-300 bg-teal-primary font-inter font-semibold max-md:text-sm px-4.5 py-2.75 rounded-xl hover:bg-teal-hover"
      href={"/files"}
    >
      Uplaod file
    </Link>
  );
}

export default function Home() {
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
          <table className="w-full font-inter ">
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

            <tbody>
              {data.map((item) => (
                <FilesTableItem key={item.id} {...item} />
              ))}
            </tbody>
          </table>
        </div>
      </MainSection>
    </>
  );
}
