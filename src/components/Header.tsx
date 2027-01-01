import { Search, Menu } from "lucide-react";

function Header() {
  return (
    <header className="flex bg-bg-app h-16  justify-between items-center border-primary border-b ">
      <div className="flex gap-3 items-center px-5 md:gap-10 ">
        <Menu className=" text-white block  md:hidden" />
        <h1 className="text-white text-xl md:text-2xl">Taskly</h1>
        <div className=" gap-5 hidden md:flex">
          <ul className="flex gap-5 text-text-main pb-1 ">
            <li className="cursor-pointer">Today</li>
            <li className="cursor-pointer">Upcoming</li>
            <li className="cursor-pointer">Completed</li>
          </ul>
        </div>
      </div>

      {/* {createPortal(<SideMenu />, document.getElementById("appWrapper")!)} */}
    </header>
  );
}
export default Header;
