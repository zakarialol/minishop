//react hooks
import { useState } from "react";
//tsx -----------------
import ButtonWithSvg from "../ui/ButtonWithSvg";
import Card from "../ui/Card";
import Categories from "./categories.tsx";
// icons -------------------------
import FilterIcon from "../../svgs/FilterIcon";
import ArrowNextSvg from "../../svgs/ArrowNextsvg.tsx";
import ArrowPreviouseSvg from "../../svgs/ArrowPreviousSvg.tsx";
//custom hooks ------------
import useScreenSize from "../../hooks/useScreenSize";
// data ------------------
import productsdata from "../../data/product.ts";

//!tsx function ***********************
export default function ProductCards({}) {
  //-------------states ----------
  const [categoryIsOpen, setCategoryIsOpen] = useState<boolean>(false);
  //--------------
  const isMobile = useScreenSize();

  const [currentPage, setCurrentPage] = useState(1);

  // Responsive products per page
  const productsPerPage = isMobile ? 8 : 12;
  const allProducts = Object.values(productsdata).flat();
  // Pagination calculations
  const totalPages = Math.ceil(allProducts.length / productsPerPage);

  const startIndex = (currentPage - 1) * productsPerPage;
  const displayedProducts = allProducts.slice(
    startIndex,
    startIndex + productsPerPage,
  );
  //--------------action ------------------
  // Navigation
  function nextPage() {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  }

  function previousPage() {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  }
  //------------------------
  function openCategory() {
    setCategoryIsOpen((prev) => !prev);
  }
  return (
    <div className="px-2 lg:px-[10%] xl:flex xl:gap-8">
      {/* //-------------- */}
      <div className="flex gap-2 justify-between mb-8 relative xl:flex-col xl:block xl:order-1">
        <div className="flex-1 flex items-center justify-center  ">
          <input
            type="text"
            className="rounded-md border border-gray-300 px-2 py-1 outline-none focus:border-blue-500  max-w-160 flex-1 w-full"
            placeholder="search"
          />
        </div>
        <ButtonWithSvg
          className="min-w-7.5 flex items-center justify-center xl:hidden"
          onClick={openCategory}
          icon={FilterIcon}
        />
        {/* categores ***************/}
        <Categories
          className={`absolute top-[calc(100%+2px)] right-0 z-40 bg-white p-4 rounded-lg min-w-60 shadow-[0_4px_15px_rgba(0,0,0,0.22)] xl:block xl:static xl:shadow-none xl:pl-0  ${categoryIsOpen ? "block" : "hidden"}`}
        />
      </div>
      {/* //-------------------- */}
      <div>
        <div className="grid xs:grid-cols-2  2xl:grid-cols-3 gap-8">
          {displayedProducts.map((product) => (
            <Card key={product.id} product={product} />
          ))}
        </div>
        {/* Pagination */}
        <div className="flex justify-center items-center mt-8 gap-4 just">
          <ButtonWithSvg
            className="cursor-pointer"
            disabled={currentPage === 1}
            icon={ArrowPreviouseSvg}
            onClick={previousPage}
          />

          <span>
            {currentPage} / {totalPages}
          </span>

          <ButtonWithSvg
            className="cursor-pointer"
            disabled={currentPage === totalPages}
            icon={ArrowNextSvg}
            onClick={nextPage}
          />
        </div>
      </div>
    </div>
  );
}
