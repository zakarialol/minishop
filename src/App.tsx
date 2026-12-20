//hooks
import { useState, useEffect } from "react";
// jsx -------------------
import Nav from "./components/nav/Nav";
import ShopTitle from "./components/nav/shopTitle";
import ButtonWithSvg from "./components/ui/ButtonWithSvg";
import FeaturesProduct from "./components/sestions/featuerProduct";
import ServiceWeOffer from "./components/sestions/serviceWeOffer";
import ProductCards from "./components/sestions/productscards";
import Categories from "./components/sestions/categories";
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
      {/* end of header  -------------------------*/}
      <main>
        <FeaturesProduct
          containerClassName="overflow-hidden relative bg-orange-50 relative"
          childClassName=" flex"
        />
      </main>
      {/* // services -------- */}
      <section>
        <ServiceWeOffer />
      </section>
      {/* // cared and categories  */}
      <section>
        <ProductCards />
      </section>
    </>
  );
}

export default App;
