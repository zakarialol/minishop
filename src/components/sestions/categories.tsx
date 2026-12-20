// react states
import FilterTitle from "../ui/Filtertitle";
import data from "../../data/product";
import CategoryBtn from "../ui/CategoryBtn";
// --------------------type ------------------
type category = keyof typeof data;
interface categoresProps {
  className?: string;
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
export default function Categories({ className = "" }: categoresProps) {
  const categories: category[] = Object.keys(data) as category[];
  return (
    <div className={className}>
      {/* categories ************ */}
      <div>
        <FilterTitle text="categories" />
        <div className="flex flex-col gap-4">
          {categories.map((category) => (
            <CategoryBtn category={category} />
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
            <input type="radio" name="price" />
            <div>{price.label}</div>
          </label>
        ))}
      </div>
    </div>
  );
}
