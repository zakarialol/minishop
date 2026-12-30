import { useEffect } from "react";
// react states
import FilterTitle from "../ui/Filtertitle";
import data from "../../data/product";
import CategoryBtn from "../ui/CategoryBtn";
import type { SetStateAction } from "react";
// --------------------type ------------------
type category = keyof typeof data;
interface categoresProps {
  className?: string;
  category: string;
  setCategory: React.Dispatch<SetStateAction<string>>;
  setpricedSelected: React.Dispatch<
    SetStateAction<{ min: number; max: number }>
  >;
  pricedSelected: { min: number; max: number };
}
// object for prices ---------------
interface PriceRange {
  label: string;
  min: number;
  max: number;
}
const priceRanges: PriceRange[] = [
  { label: "Under $10", min: 0, max: 10 },
  { label: "$10 - $20", min: 10, max: 20 },
  { label: "$20 - $30", min: 20, max: 30 },
  { label: "$30 - $40", min: 30, max: 40 },
  { label: "$40 - $50", min: 40, max: 50 },
  { label: "$50+", min: 50, max: Infinity },
];
//! the function for tsx ------------
export default function Categories({
  className = "",
  category,
  setCategory,
  pricedSelected,
  setpricedSelected,
}: categoresProps) {
  useEffect(() => {
    console.log(pricedSelected, "selected category");
    console.log(category, "category");
  }, [pricedSelected]);
  //------------stats
  const categories: category[] = Object.keys(data) as category[];
  return (
    <div className={className}>
      {/* categories ************ */}
      <div>
        <FilterTitle text="categories" />
        <div className="flex flex-col gap-4">
          <CategoryBtn
            onclick={() => {
              console.log("clicking on the all ");
              setCategory("all");
            }}
            key={"all"}
            category={category}
            productCategory={"all"}
          />
          {categories.map((productCategory) => (
            <CategoryBtn
              onclick={() => {
                setCategory((prev) =>
                  prev === productCategory ? "all" : productCategory,
                );
              }}
              key={productCategory}
              category={category}
              productCategory={productCategory}
            />
          ))}
        </div>
      </div>
      {/* // prices ***************  */}
      <div className="flex flex-col gap-3 mt-4">
        <FilterTitle text="filter by price" />
        {priceRanges.map((price) => (
          <label
            key={price.label}
            className="flex items-center gap-2 cursor-pointer"
          >
            <input
              type="radio"
              name="price"
              checked={
                price.min === pricedSelected.min &&
                price.max === pricedSelected.max
              }
              onChange={() => {}}
              onClick={() => {
                setpricedSelected((prev) => {
                  const isselected =
                    price.min === prev.min && price.max === prev.max;
                  return isselected
                    ? { ...prev, min: 0, max: Infinity }
                    : { ...prev, min: price.min, max: price.max };
                });
              }}
            />
            <div>{price.label}</div>
          </label>
        ))}
      </div>
    </div>
  );
}
