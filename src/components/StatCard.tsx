import { StatCardProps } from "@/types/type";

function StatCard({ title, value, description }: StatCardProps) {
  return (
    <div className="col-span-1 bg-surface border border-border p-4.5 rounded-xl h-37 flex flex-col justify-center">
      <p className="font-inter text-text-mute text-[14px]">{title}</p>
      <p className="font-gortesk text-Ink font-bold text-[32px] max-xl:text-[28px] max-lg:text-[30px]">{value}</p>
      <p className="font-inter text-teal-primary text-[14px]">{description}</p>
    </div>
  );
}

export default StatCard;
