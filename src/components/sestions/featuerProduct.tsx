import { data } from "../../data/product";
//state **************************
import { useEffect, useState } from "react";
//context created ------------------
import { featuerData } from "../../context/featuerData.ts";
//import tsx -------------
import ShopNowButton from "../ui/ShopNowBtn";
import AddToCartButton from "../ui/AddToCartButton";
import ButtonWithSvg from "../ui/ButtonWithSvg";
import CarouselDot from "./CarouselDot";
//import svgs --------------
import ArrowNextSvg from "../../svgs/ArrowNextsvg";
import ArrowPreviouseSvg from "../../svgs/ArrowPreviousSvg";
// featuer product -------------
const featuerProduct = Object.entries(data)
  .map(([, items]) => {
    return items.filter((item) => item.featured);
  })
  .flat();
type featuerProduct = {
  containerClassName: string;
  childClassName: string;
};
export default function FeaturesProduct({
  containerClassName = "",
  childClassName = "",
}: featuerProduct) {
  //state -----------------
  const [activeIndex, setActiveIndex] = useState<number>(0);
  //useeffect logic ---
  useEffect(() => {
    const changingIndex = setInterval(() => {
      console.log("hello world ...", activeIndex);
      console.log(`${-(activeIndex % featuerProduct.length) * 100}%`);
      // console.log()
      setActiveIndex((prev) => (prev + 1) % featuerProduct.length);
    }, 3000);
    return () => clearInterval(changingIndex);
  }, [activeIndex]);
  // actions functions ---------------
  function nextFeatuer() {
    setActiveIndex((prev) => (prev + 1) % featuerProduct.length);
  }
  function previousFeatuer() {
    setActiveIndex((prev) => {
      return (prev - 1 + featuerProduct.length) % featuerProduct.length;
    });
  }

  //?returning component ***************************
  return (
    <featuerData.Provider value={{ activeIndex, setActiveIndex }}>
      <div className={containerClassName}>
        <div
          className={childClassName}
          style={{
            transform: `translateX(-${activeIndex * 100}%)`,
          }}
        >
          {featuerProduct.map((product) => {
            return (
              <div
                key={product.id}
                className="flex flex-col gap-2 shrink-0 w-full justify-between md:flex-row lg:px-[15%] "
              >
                <div className="h-75 sm:h-115 md:order-1">
                  <img
                    className="object-cover w-full h-full"
                    src={product.image}
                    alt=""
                  />
                </div>
                {/* //image info */}
                <div className="flex justify-between gap-2 sm:gap-4 md:flex-col md:justify-center md:items-center">
                  <p className="text-sm leading-relaxed text-gray-500 md:text-base">
                    {product.description}
                  </p>
                  <div className="flex gap-2 shrink-0">
                    <ShopNowButton
                      onClick={() => {
                        console.log(
                          "u just too good zakaria keep the good work and never give up ",
                        );
                      }}
                    />
                    <AddToCartButton
                      className="w-fit h-fit"
                      onClick={() => {
                        console.log("add to cart succes fully");
                      }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        {/* // arrow right and left  */}
        <ButtonWithSvg
          icon={ArrowPreviouseSvg}
          className="absolute left-0 top-1/2 cursor-pointer inline-flex rounded-full bg-gray-300 p-1 w-8 h-8 items-center justify-center lg:bg-transparent"
          onClick={previousFeatuer}
        />
        <ButtonWithSvg
          icon={ArrowNextSvg}
          className="absolute right-0 top-1/2 cursor-pointer inline-flex rounded-full bg-gray-300 p-1 w-8 h-8 items-center justify-center bg lg:bg-transparent"
          onClick={nextFeatuer}
        />
        {/* // CarouselDot */}
        <CarouselDot className="my-4" />
      </div>
    </featuerData.Provider>
  );
}
