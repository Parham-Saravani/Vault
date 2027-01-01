import PageHeader from "@/components/PageHeader";
import Link from "next/link";
import { Metadata } from "next";
import { Suspense } from "react";
import StatCardSkeleton from "@/components/Skeletons/StatCardSkeleton";
import HomeStatCards from "@/components/StatCardGrid/HomeStatCards";
import HomePageMainContent from "@/components/PageMainContent/HomePageMainContent";
import PageMainContentSkeleton from "@/components/Skeletons/PageMainContentSkeleton";
import { takeUserStorage } from "@/lib/query";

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
  return (
    <>
      <PageHeader title="Overview" description="Your workspace at a glance">
        <Button />
      </PageHeader>

      <Suspense
        fallback={
          <div className="grid grid-cols-4 max-lg:grid-cols-2 mt-6 max-lg:gap-2 gap-3">
            {Array.from({ length: 4 }).map((item, index) => (
              <StatCardSkeleton key={index} />
            ))}
          </div>
        }
      >
        <HomeStatCards />
      </Suspense>

      <Suspense fallback={<PageMainContentSkeleton />}>
        <HomePageMainContent />
      </Suspense>
    </>
  );
}
