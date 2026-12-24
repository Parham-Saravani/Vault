import Header from "@/components/Header/Header";
import Menu from "@/components/Menu/Menu";
import type { LayoutProp } from "@/types/type";

function layout({ children }: LayoutProp) {
  return (
    <>
      <Menu />
      <div className="flex-1 h-full overflow-y-scroll hide-scrollbar">
        <Header />
        <div className="px-8 py-8 pt-25 max-md:px-4 max-md:py-5 max-md:pt-25">
          {children}
        </div>
      </div>
    </>
  );
}

export default layout;
