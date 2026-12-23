import HeaderMobileMenu from "./elements/HeaderMobileMenu";
import HeaderSearch from "./elements/HeaderSearch";
import HeaderUserDetail from "./elements/HeaderUserDetail";

function Header() {
  return (
    <div className="w-full right-0 left-0 pl-69 max-2xl:pl-67 max-xl:pl-65 max-lg:pl-25.5 fixed bg-surface px-8 max-md:px-4 h-17 flex justify-between items-center border-b border-border">
      <HeaderMobileMenu />
      <HeaderSearch />
      <HeaderUserDetail />
    </div>
  );
}

export default Header;
