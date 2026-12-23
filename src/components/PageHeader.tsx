import { PageHeaderProps } from "@/types/type";

function PageHeader({ children, title, description }: PageHeaderProps) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <h2 className="font-gortesk font-black text-4xl">{title}</h2>
        <p className="font-inter text-text-mute mt-1 text-[16px]">{description}</p>
      </div>
      {children}
    </div>
  );
}

export default PageHeader;
