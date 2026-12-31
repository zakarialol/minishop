//states
import { useState } from "react";
//jsx
import ButtonWithSvg from "../ui/ButtonWithSvg";
import ShopTitle from "../nav/shopTitle";
import Nav from "../nav/Nav";
//icons
import MenuSvg from "../../svgs/MenuSvg";

export default function header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
    <header className="flex justify-between items-center px-2 py-4 sticky top-0 z-50 bg-white lg:px-[10%] md:text-xl ">
      <ShopTitle className="font-bold capitalize" text="zakaria shop" />
      <div>
        {/* //menu icon----------------- */}
        <ButtonWithSvg
          className="md:hidden"
          icon={MenuSvg}
          onClick={() => setIsMenuOpen(true)}
        />
        {/* ---------------------- */}
        <div
          className={`${isMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"} md:opacity-100`}
        >
          <div
            onClick={() => setIsMenuOpen(false)}
            className="bg-black/40 fixed inset-0 z-10 backdrop-blur-[1px] md:hidden"
          ></div>
          <nav
            className={`flex flex-col gap-4 fixed right-0 bottom-0 top-0 w-[60vw] bg-white shadow-2xl z-50 transition-all duration-300 ${isMenuOpen ? "translate-x-0" : "translate-x-full"}  md:translate-x-0 md:static md:flex-row md:shadow-none md:transition-none md:w-fit`}
          >
            <Nav />
          </nav>
        </div>
      </div>
    </header>
  );
}
