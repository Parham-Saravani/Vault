function StatCardSkeleton() {
  return (
    <div className="col-span-1 bg-surface border border-border p-4.5 rounded-xl h-37 flex flex-col justify-center">
      <div className="h-4 w-24 bg-border animate-pulse rounded-lg" />
      <div className="h-8 w-20 bg-border animate-pulse rounded-lg mt-5" />
      <div className="h-3 w-32 bg-border animate-pulse rounded-lg mt-3" />
    </div>
  );
}

export default StatCardSkeleton;
