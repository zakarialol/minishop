//hooks
import { useState, useEffect } from "react";
// jsx -------------------
import Nav from "./components/nav/Nav";
import ShopTitle from "./components/nav/shopTitle";
import ButtonWithSvg from "./components/ui/ButtonWithSvg";
//jsx icons -------------------------
import MenuSvg from "./svgs/MenuSvg";
function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  useEffect(() => {
    console.log(isMenuOpen, "ismenuopen state");
  }, [isMenuOpen]);
  return (
    <>
      {/* //header --------------------------*/}
      <header className="flex justify-between">
        <ShopTitle className="font-bold capitalize" text="zakaria shop" />
        <div>
          <ButtonWithSvg icon={MenuSvg} onClick={() => setIsMenuOpen(true)} />
          <div
            className={`${isMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
          >
            <div
              onClick={() => setIsMenuOpen(false)}
              className="bg-black/40 fixed inset-0 z-10 backdrop-blur-[1px]"
            ></div>
            <nav
              className={`flex flex-col gap-4 fixed right-0 bottom-0 top-0 w-[60vw] bg-white shadow-2xl z-50 transition-all duration-300 ${isMenuOpen ? "translate-x-0" : "translate-x-full"}`}
            >
              <Nav />
            </nav>
          </div>
        </div>
      </header>
      {/* end of header  -------------------------*/}
    </>
  );
}

export default App;
