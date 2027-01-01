import type { MainSectionProps } from "@/types/type";

function MainSection({ title, children }: MainSectionProps) {
  return (
    <div className="bg-surface border border-border mt-6 rounded-xl">
      <div className="py-5 px-4">
        <h4 className="font-gortesk font-semibold text-[16px]">{title}</h4>
      </div>
      {children}
    </div>
  );
}

export default MainSection;
