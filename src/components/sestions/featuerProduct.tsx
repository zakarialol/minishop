import { data } from "../../data/product";
//import tsx -------------
import ShopNowButton from "../ui/ShopNowBtn";
import AddToCartButton from "../ui/AddToCartButton";
import ButtonWithSvg from "../ui/ButtonWithSvg";
//import svgs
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
  return (
    <div className={containerClassName}>
      <div className={childClassName}>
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
        className="absolute left-0 top-1/2 cursor-pointer"
        onClick={() => {
          console.log("you just click arrow previouse ##");
        }}
      />
      <ButtonWithSvg
        icon={ArrowNextSvg}
        className="absolute right-0 top-1/2 cursor-pointer"
        onClick={() => {
          console.log("you just click arrow next **");
        }}
      />
    </div>
  );
}
