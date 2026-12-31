//react hooks
import { useState, useRef, useMemo, useEffect } from "react";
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
//types --------------
import type { product } from "../../types/reusedtypes.ts";
//typs *****************
interface priceRege {
  min: number;
  max: number;
}

//!tsx function ***********************
export default function ProductCards({}) {
  //
  const allProducts = useMemo(() => {
    return Object.values(productsdata)
      .flat()
      .sort(() => Math.random() - 0.5);
  }, []);
  const inputref = useRef<HTMLInputElement>(null);
  //-------------states ----------
  const [categoryIsOpen, setCategoryIsOpen] = useState<boolean>(false);
  const [SearchValue, setSearchInput] = useState("");
  const [lastSearch, setlastSearch] = useState<product[]>(allProducts);
  const [category, setCategory] = useState<string>("all");
  const [pricedSelected, setpricedSelected] = useState<priceRege>({
    min: 0,
    max: Infinity,
  });
  //--------------
  const isMobile = useScreenSize();
  const [currentPage, setCurrentPage] = useState(1);
  // Pagination calculations
  const productsPerPage = isMobile ? 8 : 12;
  const startIndex = (currentPage - 1) * productsPerPage;
  const displayedProducts = allProducts.filter(
    (product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(SearchValue.toLowerCase());
      const pricerenge =
        product.price > pricedSelected.min &&
        product.price < pricedSelected.max;
      const selectedcategory =
        category === "all" ||
        product.name.trim().toLowerCase() === category.trim().toLowerCase();
      return matchesSearch && pricerenge && selectedcategory;
    },

    // SearchValue ? product.category.includes(SearchValue) : product,
  );
  const totalPages = Math.ceil(displayedProducts.length / productsPerPage);
  const produtswillBeDisplayed = displayedProducts.slice(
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
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const searchedValue = inputref.current?.value;
            if (displayedProducts.length > 0)
              setlastSearch(() => displayedProducts);
            setSearchInput(searchedValue ?? "");
          }}
          className="flex-1 flex items-center justify-center  "
          action=""
        >
          <input
            ref={inputref}
            type="text"
            className="rounded-md border border-gray-300 px-2 py-1 outline-none focus:border-blue-500 max-w-160 flex-1 w-full"
            placeholder="search"
          />
        </form>
        <ButtonWithSvg
          className="min-w-7.5 flex items-center justify-center xl:hidden"
          onClick={openCategory}
          icon={FilterIcon}
        />
        {/* categores ***************/}
        <Categories
          category={category}
          setCategory={setCategory}
          setpricedSelected={setpricedSelected}
          pricedSelected={pricedSelected}
          className={`absolute top-[calc(100%+2px)] right-0 z-40 bg-white p-4 rounded-lg min-w-60 shadow-[0_4px_15px_rgba(0,0,0,0.22)] xl:block xl:static xl:shadow-none xl:pl-0  ${categoryIsOpen ? "block" : "hidden"}`}
        />
      </div>
      {/* //-------------------- */}
      <div>
        {produtswillBeDisplayed.length === 0 && (
          <div className="mb-6 flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
            <p className="text-center text-sm text-slate-600">
              No products found for
            </p>
            <span className="text-sm text-slate-600">"{SearchValue}"</span>
          </div>
        )}
        <div className="grid xs:grid-cols-2  2xl:grid-cols-3 gap-8">
          {(produtswillBeDisplayed.length > 0
            ? produtswillBeDisplayed
            : lastSearch
          ).map((product) => (
            <Card key={product.id} product={product} />
          ))}
        </div>
        {/* Pagination */}
        <div
          className={`flex justify-center items-center mt-8 gap-4 just  ${currentPage === 1 && totalPages === 1 ? "hidden" : "block"}`}
        >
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
