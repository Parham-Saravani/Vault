import { Search } from "lucide-react";

function HeaderSearch() {
  return (
    <div className="max-md:hidden focus-within:border-teal-primary/70 transition-colors duration-300 bg-surface font-inter font-normal text-md relative w-110 h-11.5 border-2 border-border px-3 rounded-lg">
      <Search className="absolute bottom-0 top-0 my-auto text-text-mute size-6" />
      <input
        className="w-full h-full pl-10 outline-none placeholder:text-text-mute text-text-mute placeholder:text-[15px]"
        type="text"
        placeholder="Seach files, folders and people"
      />
    </div>
  );
}

export default HeaderSearch;
